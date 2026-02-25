# Projeto Cadastro de Livros

Este projeto é um sistema web completo para cadastro e listagem de livros, utilizando Node.js, Express, MySQL e frontend em HTML/CSS/JS puro.

## Estrutura de Pastas

```
projeto-produtos/
├── backend/
│   ├── controllers/
│   │   └── livrosController.js
│   ├── routes/
│   │   └── livros.js
│   ├── db.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── index.html
    ├── cadastro.html
    ├── style.css
    ├── index.js
    └── cadastro.js
```

## Como instalar dependências

1. Acesse a pasta `backend`:
   ```sh
   cd backend
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```

## Como rodar o backend

1. Certifique-se que o MySQL está rodando e a tabela `livros_seunome` existe no banco `web_03ma`.
2. Inicie o servidor backend:
   ```sh
   npm start
   ```
   O backend rodará na porta 3000.

## Como testar o frontend

1. Abra o arquivo `frontend/index.html` em seu navegador para ver a lista de livros.
2. Abra o arquivo `frontend/cadastro.html` para cadastrar novos livros.
3. O frontend se comunica com o backend via fetch API.

---

- Não há função de deletar livros.
- O layout é responsivo e visualmente agradável, com tema inspirado em livros.

Dúvidas? Consulte o código ou peça ajuda ao professor!
