// frontend/cadastro.js
document.getElementById('form-livro').addEventListener('submit', async function(e) {
  e.preventDefault();
  const form = e.target;
  const dados = {
    titulo: form.titulo.value,
    autor: form.autor.value,
    genero: form.genero.value,
    ano_publicacao: form.ano_publicacao.value,
    preco: form.preco.value
  };
  try {
    const resp = await fetch('http://localhost:3000/livros', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
    const result = await resp.json();
    if (resp.ok) {
      document.getElementById('mensagem').textContent = result.message;
      form.reset();
    } else {
      document.getElementById('mensagem').textContent = result.error || 'Erro ao cadastrar.';
    }
  } catch {
    document.getElementById('mensagem').textContent = 'Erro ao conectar ao servidor.';
  }
});
