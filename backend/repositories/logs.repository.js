const db = require('../config/database');

class LogsRepository {
  async findAll(filters = {}) {
    let query = `
      SELECT 
        l.IdLog as id,
        l.Tipo as tipo, 
        l.Acao as acao, 
        l.Descricao as descricao,
        l.DataHora as data_hora,
        l.Entidade as entidade,
        l.IdEntidade as id_entidade,
        f.Nome as nome_funcionario
      FROM LogSistema l
      LEFT JOIN Funcionario f ON l.IdFuncionario = f.IdFuncionario
      WHERE 1=1
    `;
    const values = [];

    if (filters.id_instituicao) {
      values.push(filters.id_instituicao);
      query += ` AND (l.IdInstituicao = $${values.length} OR l.IdInstituicao IS NULL)`;
    }

    if (filters.data_inicio) {
      values.push(filters.data_inicio);
      query += ` AND l.DataHora >= $${values.length}::timestamp`;
    }

    if (filters.data_fim) {
      values.push(filters.data_fim);
      query += ` AND l.DataHora < $${values.length}::timestamp + interval '1 day'`;
    }

    query += ` ORDER BY l.DataHora DESC LIMIT 500`;

    const { rows } = await db.query(query, values);
    return rows;
  }
}

module.exports = new LogsRepository();
