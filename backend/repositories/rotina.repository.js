const db = require('../config/database');

class RotinaRepository {
  async findByAlunoAndDate(idAluno, data, de, ate) {
    let query = `
      SELECT rc.IdRotinaChecklist as id, rc.RotinaFeita as realizado, rc.ObsDeNao as observacao, 
             rc.DataHoraSys as data_hora, c.Descricao as tipo
      FROM RotinaChecklist rc
      JOIN Checklist c ON rc.IdChecklist = c.IdChecklist
      WHERE rc.IdAluno = $1 
    `;
    const values = [idAluno];
    
    if (de && ate) {
      query += ` AND DATE(rc.DataHoraSys) >= $2 AND DATE(rc.DataHoraSys) <= $3`;
      values.push(de, ate);
    } else {
      query += ` AND DATE(rc.DataHoraSys) = $2`;
      values.push(data);
    }
    
    const { rows } = await db.query(query, values);
    return rows;
  }

  async findChecklistByTipo(tipo) {
    const query = `SELECT IdChecklist as id FROM Checklist WHERE Descricao = $1`;
    const { rows } = await db.query(query, [tipo]);
    return rows[0];
  }

  async create(data) {
    // data.tipo needs to map to a checklist item
    let checklist = await this.findChecklistByTipo(data.tipo);
    if (!checklist) {
      // Create if not exists
      const { rows } = await db.query(`INSERT INTO Checklist (Descricao, Ativo) VALUES ($1, true) RETURNING IdChecklist as id`, [data.tipo]);
      checklist = rows[0];
    }

    const query = `
      INSERT INTO RotinaChecklist (IdChecklist, IdAluno, IdFuncionario, DataHoraSys, RotinaFeita, ObsDeNao)
      VALUES ($1, $2, $3, NOW(), $4, $5)
      RETURNING IdRotinaChecklist as id
    `;
    const values = [checklist.id, data.id_aluno, data.id_funcionario, data.realizado, data.observacao];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async update(id, data) {
    const query = `
      UPDATE RotinaChecklist
      SET RotinaFeita = COALESCE($1, RotinaFeita),
          ObsDeNao = COALESCE($2, ObsDeNao)
      WHERE IdRotinaChecklist = $3
      RETURNING IdRotinaChecklist as id
    `;
    const values = [data.realizado, data.observacao, id];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async findById(id) {
    const query = `SELECT IdRotinaChecklist as id, IdFuncionario as id_funcionario, DataHoraSys as data_hora FROM RotinaChecklist WHERE IdRotinaChecklist = $1`;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }
}

module.exports = new RotinaRepository();
