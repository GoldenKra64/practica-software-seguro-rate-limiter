const express = require('express');
const router = express.Router();
const authController = require('../../controllers/v2/auth.controller');
const validateDto = require('../../middleware/validate.middleware');
const { registerSchema, loginSchema } = require('../../models/auth.models');

const { rateLimit } = require('express-rate-limit');
const { ApiResponse } = require('../../utils/api.response');

const loginLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minuto
    max: 5,
    skipSuccessfulRequests: true,
    handler: (_req, res) => {
        const response = new ApiResponse(false, 429, 'Demasiados intentos fallidos', null);
        return res.status(429).json(response);
    },
});

router.post('/register', validateDto(registerSchema), authController.register);
router.post('/login', loginLimiter, validateDto(loginSchema), authController.login);

module.exports = router;