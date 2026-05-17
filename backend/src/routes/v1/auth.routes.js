const express = require('express');
const router = express.Router();
const authController = require('../../controllers/v1/auth.controller');
const validateDto = require('../../middleware/validate.middleware');
const { registerSchema, loginSchema } = require('../../models/auth.models');

router.post('/register', validateDto(registerSchema), authController.register);
router.post('/login', validateDto(loginSchema), authController.login);

module.exports = router;