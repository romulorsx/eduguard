const logsRepo = require('../repositories/logs.repository');

class LogsService {
  async listAll(filters) {
    // RN-016: Read-only, sem funções de escrita ou delete neste service.
    return await logsRepo.findAll(filters);
  }
}

module.exports = new LogsService();
