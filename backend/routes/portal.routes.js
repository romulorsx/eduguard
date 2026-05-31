const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { authorizeType } = require('../middleware/roles');
const portalController = require('../controllers/portal.controller');

router.use(authMiddleware);
router.use(authorizeType('responsavel'));

router.get('/alunos', portalController.getMeusAlunos);
router.get('/aluno/:id/resumo', portalController.getResumoAluno);
router.get('/comunicados', portalController.getMeusComunicados);

module.exports = router;
