const express = require('express');
const router = express.Router();
const alunosController = require('../controllers/alunos.controller');
const authMiddleware = require('../middleware/auth');
const { authorize } = require('../middleware/roles');
const upload = require('../config/multer');

router.use(authMiddleware);

// Todos os funcionários e responsáveis (dos seus alunos) podem listar/ver, mas a filtragem será no frontend ou em regra avançada
router.get('/', alunosController.listAll);
router.get('/:id', alunosController.getById);

// Apenas gestão pode criar/editar
router.post('/', authorize('diretor', 'coordenador', 'secretario'), upload.single('foto'), alunosController.create);
router.put('/:id', authorize('diretor', 'coordenador', 'secretario'), upload.single('foto'), alunosController.update);
router.post('/:id/responsaveis', authorize('diretor', 'coordenador', 'secretario'), alunosController.vincularResponsavel);
router.delete('/:id/responsaveis/:idResp', authorize('diretor', 'coordenador', 'secretario'), alunosController.desvincularResponsavel);

module.exports = router;
