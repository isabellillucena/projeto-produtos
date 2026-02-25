// frontend/index.js
fetch('http://localhost:3000/livros')
  .then(res => res.json())
  .then(livros => {
    const tbody = document.getElementById('tbody-livros');
    tbody.innerHTML = '';
    livros.forEach(livro => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${livro.titulo}</td>
        <td>${livro.autor}</td>
        <td>${livro.genero}</td>
        <td>${livro.ano_publicacao}</td>
        <td>${Number(livro.preco).toFixed(2)}</td>
      `;
      tbody.appendChild(tr);
    });
  })
  .catch(() => {
    document.getElementById('tbody-livros').innerHTML = '<tr><td colspan="5">Erro ao carregar livros.</td></tr>';
  });
