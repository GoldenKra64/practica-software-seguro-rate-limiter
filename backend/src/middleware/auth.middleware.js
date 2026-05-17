const jwt = require('jsonwebtoken');
const { ApiResponse } = require('../utils/api.response');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

const authMiddleware = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        const response = new ApiResponse(false, 401, 'Token no proporcionado', null);
        return res.status(401).json(response);
    }

    const token = header.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        const response = new ApiResponse(false, 401, 'Token invalido o expirado', null);
        return res.status(401).json(response);
    }
};

module.exports = authMiddleware;
