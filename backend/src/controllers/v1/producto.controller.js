const prisma = require('../../utils/prisma');
const { ApiResponse } = require('../../utils/api.response');

module.exports = {
    getAll: async (req, res) => {
        try {
            const productos = await prisma.producto.findMany({
                where: { usuarioId: req.user.id }
            });

            if (productos.length === 0) {
                const response = new ApiResponse(true, 200, 'No se encontraron productos', []);
                return res.status(200).json(response);
            }

            const response = new ApiResponse(true, 200, 'Productos obtenidos', productos);
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    getById: async (req, res) => {
        try {
            const producto = await prisma.producto.findFirst({
                where: { id: parseInt(req.params.id), usuarioId: req.user.id }
            });
            if (!producto) {
                const response = new ApiResponse(false, 404, 'Producto no encontrado', null);
                return res.status(404).json(response);
            }
            const response = new ApiResponse(true, 200, 'Producto obtenido', producto);
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    create: async (req, res) => {
        try {
            const producto = await prisma.producto.create({
                data: { ...req.body, usuarioId: req.user.id }
            });
            const response = new ApiResponse(true, 201, 'Producto creado', producto);
            return res.status(201).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    update: async (req, res) => {
        try {
            const existing = await prisma.producto.findFirst({
                where: { id: parseInt(req.params.id), usuarioId: req.user.id }
            });
            if (!existing) {
                const response = new ApiResponse(false, 404, 'Producto no encontrado', null);
                return res.status(404).json(response);
            }

            const producto = await prisma.producto.update({
                where: { id: parseInt(req.params.id) },
                data: { ...req.body }
            });
            const response = new ApiResponse(true, 200, 'Producto actualizado', producto);
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    delete: async (req, res) => {
        try {
            const existing = await prisma.producto.findFirst({
                where: { id: parseInt(req.params.id), usuarioId: req.user.id }
            });
            if (!existing) {
                const response = new ApiResponse(false, 404, 'Producto no encontrado', null);
                return res.status(404).json(response);
            }

            await prisma.producto.delete({ where: { id: parseInt(req.params.id) } });
            const response = new ApiResponse(true, 200, 'Producto eliminado', null);
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    }
};
