// backend/routes/livros.js
const express = require('express');
const router = express.Router();
const livrosController = require('../controllers/livrosController');

router.get('/', livrosController.getLivros);
router.post('/', livrosController.createLivro);

module.exports = router;
