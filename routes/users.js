const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET /api/users - Listar todos os usuários
router.get('/', userController.getAll);

// GET /api/users/:id - Obter usuário por ID
router.get('/:id', userController.getById);

// POST /api/users - Criar novo usuário
router.post('/', userController.create);

// PUT /api/users/:id - Atualizar usuário
router.put('/:id', userController.update);

// DELETE /api/users/:id - Deletar usuário
router.delete('/:id', userController.delete);

module.exports = router;

