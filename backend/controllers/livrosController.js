// backend/controllers/livrosController.js
const db = require('../db');

exports.getLivros = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM livros');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar livros.' });
  }
};

exports.createLivro = async (req, res) => {
  const { titulo, autor, genero, ano_publicacao, preco } = req.body;
  if (!titulo || !autor || !genero || !ano_publicacao || !preco) {
    return res.status(400).json({ error: 'Preencha todos os campos.' });
  }
  try {
    await db.query(
      'INSERT INTO livros (titulo, autor, genero, ano_publicacao, preco) VALUES (?, ?, ?, ?, ?)',
      [titulo, autor, genero, ano_publicacao, preco]
    );
    res.json({ message: 'Livro cadastrado com sucesso!' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao cadastrar livro.' });
  }
};
