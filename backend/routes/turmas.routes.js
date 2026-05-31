const express = require('express');
const router = express.Router();
const turmasController = require('../controllers/turmas.controller');
const authMiddleware = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

router.use(authMiddleware);

router.get('/', turmasController.listAll);
router.get('/:id', turmasController.getById);

router.post('/', authorize('diretor', 'coordenador', 'secretario'), turmasController.create);
router.put('/:id', authorize('diretor', 'coordenador', 'secretario'), turmasController.update);
router.post('/:id/alunos', authorize('diretor', 'coordenador', 'secretario'), turmasController.vincularAluno);
router.delete('/:id/alunos/:idAluno', authorize('diretor', 'coordenador', 'secretario'), turmasController.desvincularAluno);

module.exports = router;
