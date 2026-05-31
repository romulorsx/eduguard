const db = require('../config/database');

class PontoRepository {
  async findByAlunoAndDate(idAluno, data) {
    const query = `
      SELECT IdEntradaSaida as id, IdFuncionario as id_funcionario_entrada, IdResponsavel as id_responsavel_saida, 
             Descricao as status, DataHoraSys as data_hora
      FROM EntradaSaida
      WHERE IdAluno = $1 AND DATE(DataHoraSys) = $2
    `;
    const { rows } = await db.query(query, [idAluno, data]);
    
    // Convert to the expected format by the service
    if (rows.length === 0) return null;
    
    const entradas = rows.filter(r => r.status === 'ENTRADA');
    const saidas = rows.filter(r => r.status === 'SAIDA');
    
    return {
      id: rows[0].id,
      hora_entrada: entradas[0]?.data_hora,
      hora_saida: saidas[0]?.data_hora
    };
  }

  async registrarEntrada(data) {
    const query = `
      INSERT INTO EntradaSaida (IdFuncionario, IdAluno, Descricao, DataHoraSys)
      VALUES ($1, $2, 'ENTRADA', NOW())
      RETURNING IdEntradaSaida as id
    `;
    const values = [data.id_funcionario_entrada, data.id_aluno];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async registrarSaida(id, data) {
    const query = `
      INSERT INTO EntradaSaida (IdFuncionario, IdAluno, IdResponsavel, Descricao, DataHoraSys)
      VALUES ($1, $2, $3, 'SAIDA', NOW())
      RETURNING IdEntradaSaida as id
    `;
    const values = [data.id_funcionario_saida, data.id_aluno, data.id_responsavel_saida];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async findPresencaDia(data, idInstituicao) {
    const query = `
      SELECT a.IdAluno as id_aluno, a.Nome as nome_aluno, a.Matricula as matricula, a.Foto as foto_url,
             t.CodigoTurma as nome_turma,
             e.Descricao as status, e.DataHoraSys as data_hora,
             r.Nome as nome_responsavel
      FROM EntradaSaida e
      JOIN Aluno a ON e.IdAluno = a.IdAluno
      LEFT JOIN (
        SELECT IdAluno, MAX(IdTurma) as IdTurma
        FROM Enturmacao
        GROUP BY IdAluno
      ) ent ON a.IdAluno = ent.IdAluno
      LEFT JOIN Turma t ON ent.IdTurma = t.IdTurma
      LEFT JOIN Responsavel r ON e.IdResponsavel = r.IdResponsavel
      WHERE DATE(e.DataHoraSys) = $1
      ORDER BY e.DataHoraSys DESC
    `;
    const { rows } = await db.query(query, [data]);
    
    const normalizeFoto = (foto) => {
      if (!foto) return null;
      if (Buffer.isBuffer(foto)) return foto.toString('utf8');
      if (foto.type === 'Buffer' && Array.isArray(foto.data)) return Buffer.from(foto.data).toString('utf8');
      return String(foto);
    };

    return rows.map(row => ({
      ...row,
      foto_url: normalizeFoto(row.foto_url)
    }));
  }

  async findHistorico(idAluno, de, ate) {
    let query = `
      SELECT IdEntradaSaida as id, Descricao as status, DataHoraSys as data_hora
      FROM EntradaSaida
      WHERE IdAluno = $1
    `;
    const params = [idAluno];
    let paramCount = 2;

    if (de) {
      query += ` AND DATE(DataHoraSys) >= $${paramCount++}`;
      params.push(de);
    }
    if (ate) {
      query += ` AND DATE(DataHoraSys) <= $${paramCount++}`;
      params.push(ate);
    }

    query += ` ORDER BY DataHoraSys DESC`;
    const { rows } = await db.query(query, params);
    return rows;
  }
}

module.exports = new PontoRepository();
