const { z } = require('zod');

const productoSchema = z.object({
    id: z.number(),
    nombre: z.string(),
    descripcion: z.string().optional(),
    precio: z.number(),
    stock: z.number(),
    usuarioId: z.number()
});

const createProductoSchema = z.object({
    nombre: z.string(),
    descripcion: z.string().optional(),
    precio: z.number(),
    stock: z.number()
});

const updateProductoSchema = createProductoSchema.partial();

module.exports = {
    productoSchema,
    createProductoSchema,
    updateProductoSchema
};