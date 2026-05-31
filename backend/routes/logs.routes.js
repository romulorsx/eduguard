const express = require('express');
const router = express.Router();
const logsController = require('../controllers/logs.controller');
const authMiddleware = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

router.use(authMiddleware);

router.get('/', authorize('diretor'), logsController.listAll);

module.exports = router;
