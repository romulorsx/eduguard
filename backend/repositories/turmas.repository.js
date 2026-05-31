const db = require('../config/database');

class TurmasRepository {
  async findAll(idInstituicao) {
    const query = `
      SELECT t.IdTurma as id, t.CodigoTurma as codigo_turma, t.CodigoTurma as nome, 
             t.HoraIni as hora_ini, t.HoraFim as hora_fim, t.DataIni as data_ini,
             t.CapacidadeMaxima as capacidade_maxima, f.Nome as professor_responsavel,
             t.IdFuncionario as id_funcionario_responsavel
      FROM Turma t
      LEFT JOIN Funcionario f ON t.IdFuncionario = f.IdFuncionario
      WHERE t.IdInstituicao = $1
      ORDER BY t.CodigoTurma
    `;
    const { rows } = await db.query(query, [idInstituicao]);
    return rows;
  }

  async findById(id) {
    const query = `
      SELECT t.IdTurma as id, t.CodigoTurma as codigo_turma, t.CodigoTurma as nome, 
             t.HoraIni as hora_ini, t.HoraFim as hora_fim, t.DataIni as data_ini,
             t.CapacidadeMaxima as capacidade_maxima, f.Nome as professor_responsavel,
             t.IdFuncionario as id_funcionario_responsavel
      FROM Turma t
      LEFT JOIN Funcionario f ON t.IdFuncionario = f.IdFuncionario
      WHERE t.IdTurma = $1
    `;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }

  async create(data) {
    const query = `
      INSERT INTO Turma (IdInstituicao, IdFuncionario, CodigoTurma, CapacidadeMaxima, HoraIni, HoraFim, DataIni, DataFim)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $7::date + interval '1 year')
      RETURNING IdTurma as id, CodigoTurma as codigo_turma, CodigoTurma as nome
    `;
    const values = [
      data.id_instituicao, 
      data.id_funcionario_responsavel || null, 
      data.nome, 
      data.capacidade_maxima,
      data.hora_ini || '07:00',
      data.hora_fim || '12:00',
      data.data_ini || new Date().toISOString().split('T')[0]
    ];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async update(id, data) {
    const query = `
      UPDATE Turma
      SET IdFuncionario = COALESCE($1, IdFuncionario),
          CodigoTurma = COALESCE($2, CodigoTurma),
          CapacidadeMaxima = COALESCE($3, CapacidadeMaxima),
          HoraIni = COALESCE($4, HoraIni),
          HoraFim = COALESCE($5, HoraFim)
      WHERE IdTurma = $6
      RETURNING IdTurma as id, CodigoTurma as codigo_turma, CodigoTurma as nome
    `;
    const values = [data.id_funcionario_responsavel, data.nome, data.capacidade_maxima, data.hora_ini, data.hora_fim, id];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async countAlunos(idTurma) {
    const query = `SELECT COUNT(*) FROM Enturmacao WHERE IdTurma = $1`;
    const { rows } = await db.query(query, [idTurma]);
    return parseInt(rows[0].count, 10);
  }

  async findAlunos(idTurma) {
    const query = `
      SELECT a.IdAluno as id, a.IdAluno as id_aluno, a.Nome as nome, a.Nome as nome_aluno, a.Matricula as matricula
      FROM Aluno a
      JOIN Enturmacao e ON a.IdAluno = e.IdAluno
      WHERE e.IdTurma = $1
      ORDER BY a.Nome
    `;
    const { rows } = await db.query(query, [idTurma]);
    return rows;
  }

  async getTurmaDoAluno(idAluno) {
    const query = `SELECT IdTurma FROM Enturmacao WHERE IdAluno = $1 LIMIT 1`;
    const { rows } = await db.query(query, [idAluno]);
    return rows.length ? rows[0].idturma : null;
  }

  async vincularAluno(idAluno, idTurma) {
    const query = `
      INSERT INTO Enturmacao (IdAluno, IdTurma, DtMatricula)
      VALUES ($1, $2, CURRENT_DATE)
      ON CONFLICT DO NOTHING
    `;
    await db.query(query, [idAluno, idTurma]);
    return true;
  }

  async desvincularAluno(idAluno, idTurma) {
    const query = `DELETE FROM Enturmacao WHERE IdAluno = $1 AND IdTurma = $2`;
    await db.query(query, [idAluno, idTurma]);
    return true;
  }
}

module.exports = new TurmasRepository();
