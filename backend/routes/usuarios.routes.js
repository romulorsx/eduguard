const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuarios.controller');
const authMiddleware = require('../middleware/auth');
const { authorize, authorizeType } = require('../middleware/roles');
const upload = require('../config/multer');

router.use(authMiddleware);
router.use(authorizeType('funcionario')); // Apenas funcionários gerenciam usuários

router.get('/', authorize('diretor', 'coordenador', 'secretario'), usuariosController.listAll);
router.get('/:id', authorize('diretor', 'coordenador', 'secretario'), usuariosController.getById);
router.post('/', authorize('diretor'), upload.single('foto'), usuariosController.create);
router.put('/:id', authorize('diretor'), upload.single('foto'), usuariosController.update);
router.patch('/:id/inativar', authorize('diretor'), usuariosController.toggleStatus);

module.exports = router;
