const express = require('express');
const router = express.Router();
const authMiddleware = require('../../middleware/auth.middleware');
const clienteController = require('../../controllers/v1/cliente.controller');

const { createClienteSchema, updateClienteSchema } = require('../../models/cliente.models');
const validateDto = require('../../middleware/validate.middleware');

router.use(authMiddleware);

router.get('/', authMiddleware, clienteController.getAll);
router.get('/:id', authMiddleware, clienteController.getById);
router.post('/', authMiddleware, validateDto(createClienteSchema), clienteController.create);
router.put('/:id', authMiddleware, validateDto(updateClienteSchema), clienteController.update);
router.delete('/:id', authMiddleware, clienteController.delete);

module.exports = router;
