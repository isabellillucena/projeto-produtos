// backend/server.js
const express = require('express');
const cors = require('cors');
const livrosRoutes = require('./routes/livros');
require('./db'); // Garante conexão ao iniciar

const app = express();

app.use(cors());
app.use(express.json());

app.use('/livros', livrosRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
