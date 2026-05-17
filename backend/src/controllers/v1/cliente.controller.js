const prisma = require('../../utils/prisma');
const { ApiResponse } = require('../../utils/api.response');

module.exports = {
    getAll: async (req, res) => {
        try {
            const clientes = await prisma.cliente.findMany({
                where: { usuarioId: req.user.id }
            });
            if (!clientes) {
                const response = new ApiResponse(false, 404, 'Clientes no encontrados', null);
                return res.status(404).json(response);
            }

            const response = new ApiResponse(true, 200, 'Clientes obtenidos', clientes);
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    getById: async (req, res) => {
        try {
            const cliente = await prisma.cliente.findFirst({
                where: { id: parseInt(req.params.id), usuarioId: req.user.id }
            });
            if (!cliente) {
                const response = new ApiResponse(false, 404, 'Cliente no encontrado', null);
                return res.status(404).json(response);
            }

            const response = new ApiResponse(true, 200, 'Cliente obtenido', cliente);
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    create: async (req, res) => {
        try {
            const cliente = await prisma.cliente.create({
                data: { ...req.body, usuarioId: req.user.id }
            });
            const response = new ApiResponse(true, 201, 'Cliente creado', cliente);
            return res.status(201).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    update: async (req, res) => {
        try {
            const existing = await prisma.cliente.findFirst({
                where: { id: parseInt(req.params.id), usuarioId: req.user.id }
            });
            if (!existing) {
                const response = new ApiResponse(false, 404, 'Cliente no encontrado', null);
                return res.status(404).json(response);
            }

            const cliente = await prisma.cliente.update({
                where: { id: parseInt(req.params.id) },
                data: { ...req.body }
            });
            const response = new ApiResponse(true, 200, 'Cliente actualizado', cliente);
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    delete: async (req, res) => {
        try {
            const existing = await prisma.cliente.findFirst({
                where: { id: parseInt(req.params.id), usuarioId: req.user.id }
            });
            if (!existing) {
                const response = new ApiResponse(false, 404, 'Cliente no encontrado', null);
                return res.status(404).json(response);
            }

            await prisma.cliente.delete({ where: { id: parseInt(req.params.id) } });
            const response = new ApiResponse(true, 200, 'Cliente eliminado', null);
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    }
};