const express = require('express');
const router = express.Router();
const comunicacaoController = require('../controllers/comunicacao.controller');
const authMiddleware = require('../middleware/auth');
const { authorize, authorizeType } = require('../middleware/roles');

router.use(authMiddleware);

router.get('/', comunicacaoController.listAll);
router.get('/:id', comunicacaoController.getById);

router.post('/', authorize('diretor', 'coordenador', 'secretario', 'professor'), comunicacaoController.publicar);
router.put('/:id', authorize('diretor', 'coordenador', 'secretario', 'professor'), comunicacaoController.update);
router.post('/avisos/:id/responder', authorizeType('responsavel'), comunicacaoController.responder);

module.exports = router;
