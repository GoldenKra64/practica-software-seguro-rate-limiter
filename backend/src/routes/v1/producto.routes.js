const express = require('express');
const router = express.Router();
const authMiddleware = require('../../middleware/auth.middleware');
const productoController = require('../../controllers/v1/producto.controller');

const { createProductoSchema, updateProductoSchema } = require('../../models/producto.models');
const validateDto = require('../../middleware/validate.middleware');

router.use(authMiddleware);

router.get('/', authMiddleware, productoController.getAll);
router.get('/:id', authMiddleware, productoController.getById);
router.post('/', authMiddleware, validateDto(createProductoSchema), productoController.create);
router.put('/:id', authMiddleware, validateDto(updateProductoSchema), productoController.update);
router.delete('/:id', authMiddleware, productoController.delete);

module.exports = router;
