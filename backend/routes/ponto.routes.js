const express = require('express');
const router = express.Router();
const pontoController = require('../controllers/ponto.controller');
const authMiddleware = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

router.use(authMiddleware);

// Entrada/saída operada por porteiros, professores, coordenadores e diretor
router.post('/entrada', authorize('diretor', 'coordenador', 'professor', 'porteiro'), pontoController.registrarEntrada);
router.post('/saida', authorize('diretor', 'coordenador', 'professor', 'porteiro'), pontoController.registrarSaida);

router.get('/', pontoController.getPresencaDia);
router.get('/aluno/:id', pontoController.getHistorico);
router.post('/validar-responsavel', authorize('diretor', 'coordenador', 'professor', 'porteiro'), pontoController.validarResponsavel);

module.exports = router;
