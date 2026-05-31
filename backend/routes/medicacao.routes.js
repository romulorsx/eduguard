const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const medicacaoController = require('../controllers/medicacao.controller');
const authMiddleware = require('../middleware/auth');
const { authorize, authorizeType } = require('../middleware/roles');

// Config do Multer para uploads
const upload = require('../config/multer');

router.use(authMiddleware);

// Responsáveis e Professores/Gestão podem ver
router.get('/aluno/:id_aluno', medicacaoController.listByAluno);
router.get('/aluno/:id_aluno/historico', medicacaoController.historicoAdministracoes);
router.get('/:id', medicacaoController.getById);

// Responsáveis agendam (e Direção tbm pode)
router.post('/agendar', upload.single('receita'), medicacaoController.agendar);
router.put('/:id', authorize('diretor', 'coordenador'), medicacaoController.update);

// Administrar: apenas funcionários
router.post('/:id/administrar', authorizeType('funcionario'), medicacaoController.administrar);

module.exports = router;
