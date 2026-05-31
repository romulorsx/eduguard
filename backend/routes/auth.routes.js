const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.post('/verify-mfa', authController.verifyMfa);

const authMiddleware = require('../middleware/auth');
router.put('/perfil', authMiddleware, authController.updateProfile);

module.exports = router;
