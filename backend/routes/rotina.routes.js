const express = require('express');
const router = express.Router();
const rotinaController = require('../controllers/rotina.controller');
const authMiddleware = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

router.use(authMiddleware);

router.get('/aluno/:id', rotinaController.getByAlunoAndDate);

// Professores e coordenadores gerenciam a rotina
router.post('/', authorize('professor', 'coordenador', 'diretor'), rotinaController.registrar);
router.put('/:id', authorize('professor', 'coordenador', 'diretor'), rotinaController.corrigir);

module.exports = router;
