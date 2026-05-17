const { z } = require('zod');

const clienteSchema = z.object({
    id: z.number(),
    nombre: z.string(),
    apellido: z.string(),
    telefono: z.string().optional(),
    email: z.string().email().optional(),
    direccion: z.string().optional(),
    usuarioId: z.number()
});

const createClienteSchema = z.object({
    nombre: z.string(),
    apellido: z.string(),
    telefono: z.string().optional(),
    email: z.string().email().optional(),
    direccion: z.string().optional()
});

const updateClienteSchema = createClienteSchema.partial();

module.exports = {
    clienteSchema,
    createClienteSchema,
    updateClienteSchema
};