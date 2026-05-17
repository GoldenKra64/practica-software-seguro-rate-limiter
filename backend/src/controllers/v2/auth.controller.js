const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../../utils/prisma');
const { registerSchema, loginSchema } = require('../../models/auth.models');
const { ApiResponse } = require('../../utils/api.response');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

module.exports = {
    register: async (req, res) => {
        try {
            const { name, email, password } = registerSchema.parse(req.body);

            const exists = await prisma.usuario.findUnique({ where: { email } });
            if (exists) {
                const response = new ApiResponse(false, 409, 'El email ya esta registrado', null);
                return res.status(409).json(response);
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const usuario = await prisma.usuario.create({
                data: { nombre: name, email, password: hashedPassword }
            });

            const { password: _, ...userData } = usuario;

            const response = new ApiResponse(true, 201, 'Usuario registrado exitosamente', userData);
            return res.status(201).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    },

    login: async (req, res) => {
        try {
            const { email, password } = loginSchema.parse(req.body);

            const usuario = await prisma.usuario.findUnique({ where: { email } });
            if (!usuario) {
                const response = new ApiResponse(false, 401, 'Credenciales Invalidas', null);
                return res.status(401).json(response);
            }

            const validPassword = await bcrypt.compare(password, usuario.password);
            if (!validPassword) {
                const response = new ApiResponse(false, 401, 'Credenciales Invalidas', null);
                return res.status(401).json(response);
            }

            const token = jwt.sign(
                { id: usuario.id, email: usuario.email },
                JWT_SECRET,
                { expiresIn: '24h' }
            );

            const response = new ApiResponse(true, 200, 'Login exitoso', { token });
            return res.status(200).json(response);
        } catch (error) {
            const response = new ApiResponse(false, 500, error.message, null);
            return res.status(500).json(response);
        }
    }
};