const logsService = require('../services/logs.service');

class LogsController {
  async listAll(req, res, next) {
    try {
      const filters = {
        id_instituicao: req.user.id_instituicao,
        data_inicio: req.query.data_inicio || req.query.de,
        data_fim: req.query.data_fim || req.query.ate
      };
      const result = await logsService.listAll(filters);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new LogsController();
