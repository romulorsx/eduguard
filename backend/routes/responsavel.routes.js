const express = require('express');
const router = express.Router();
const responsavelController = require('../controllers/responsavel.controller');
const authMiddleware = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

router.use(authMiddleware);

// Todos os funcionários podem listar
router.get('/', responsavelController.listAll);
router.get('/:id', responsavelController.getById);

const upload = require('../config/multer');

// Apenas Diretor/Coordenador/Secretário podem criar/editar
router.post('/', authorize('diretor', 'coordenador', 'secretario'), upload.single('foto'), responsavelController.create);
router.put('/:id', authorize('diretor', 'coordenador', 'secretario'), upload.single('foto'), responsavelController.update);

router.post('/:id/alunos', authorize('diretor', 'coordenador', 'secretario'), responsavelController.vincularAluno);
router.delete('/:id/alunos/:idAluno', authorize('diretor', 'coordenador', 'secretario'), responsavelController.desvincularAluno);

module.exports = router;
