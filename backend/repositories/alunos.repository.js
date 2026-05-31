const db = require('../config/database');

class AlunosRepository {
  async findAll(idInstituicao, filters = {}) {
    let query = `
      SELECT a.IdAluno as id, a.Nome as nome, a.Matricula as matricula, a.DataNascimento as data_nascimento, a.Ativo as ativo, a.Foto as foto_url
      FROM Aluno a
      WHERE 1=1
    `;
    const params = [];

    if (filters.id_turma) {
      query += ` AND EXISTS (SELECT 1 FROM Enturmacao e WHERE e.IdAluno = a.IdAluno AND e.IdTurma = $1)`;
      params.push(filters.id_turma);
    }

    query += ` ORDER BY a.Nome`;
    const { rows } = await db.query(query, params);
    return rows;
  }

  async findById(id) {
    const query = `
      SELECT IdAluno as id, Nome as nome, Matricula as matricula, DataNascimento as data_nascimento, Ativo as ativo, Foto as foto_url
      FROM Aluno 
      WHERE IdAluno = $1
    `;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }

  async findByMatricula(matricula) {
    const query = `
      SELECT IdAluno as id, Nome as nome, Matricula as matricula
      FROM Aluno 
      WHERE Matricula = $1
    `;
    const { rows } = await db.query(query, [matricula]);
    return rows[0];
  }

  async create(data) {
    const query = `
      INSERT INTO Aluno (Nome, Matricula, DataNascimento, Foto, Ativo, DataCriacao)
      VALUES ($1, $2, $3, $4, true, NOW())
      RETURNING IdAluno as id, Nome as nome, Matricula as matricula, Foto as foto_url
    `;
    const values = [data.nome, data.matricula, data.data_nascimento, data.foto_url || null];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async update(id, data) {
    const query = `
      UPDATE Aluno
      SET Nome = COALESCE($1, Nome),
          DataNascimento = COALESCE($2, DataNascimento),
          Matricula = COALESCE($3, Matricula),
          Foto = COALESCE($4, Foto)
      WHERE IdAluno = $5
      RETURNING IdAluno as id, Nome as nome, Matricula as matricula, Foto as foto_url
    `;
    const values = [data.nome, data.data_nascimento, data.matricula, data.foto_url, id];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async findResponsaveis(idAluno) {
    const query = `
      SELECT r.IdResponsavel as id, r.IdResponsavel as id_responsavel, r.Nome as nome, r.CPF as cpf, r.Celular as telefone, 
             r.DescricaoTipo as parentesco, r.Master as autorizado_retirada, r.Foto as foto_url
      FROM Responsavel r
      JOIN ResponsavelAluno ra ON r.IdResponsavel = ra.IdResponsavel
      WHERE ra.IdAluno = $1 AND r.Ativo = true
    `;
    const { rows } = await db.query(query, [idAluno]);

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

  async vincularResponsavel(data) {
    const query = `
      INSERT INTO ResponsavelAluno (IdResponsavel, IdAluno)
      VALUES ($1, $2)
      ON CONFLICT DO NOTHING
    `;
    const values = [data.id_responsavel, data.id_aluno];
    await db.query(query, values);
    return true;
  }

  async desvincularResponsavel(idResponsavel, idAluno) {
    const query = `DELETE FROM ResponsavelAluno WHERE IdResponsavel = $1 AND IdAluno = $2`;
    await db.query(query, [idResponsavel, idAluno]);
    return true;
  }
  async findTurma(idAluno) {
    const query = `
      SELECT t.IdTurma as id, t.CodigoTurma as nome, t.CodigoTurma as codigo_turma, 
             f.IdFuncionario as professor_id, f.Nome as professor_nome
      FROM Enturmacao e
      JOIN Turma t ON e.IdTurma = t.IdTurma
      LEFT JOIN Funcionario f ON t.IdFuncionario = f.IdFuncionario
      WHERE e.IdAluno = $1
      ORDER BY e.DtMatricula DESC NULLS LAST
      LIMIT 1
    `;
    const { rows } = await db.query(query, [idAluno]);
    if (!rows[0]) return null;
    
    return {
      id: rows[0].id,
      nome: rows[0].nome,
      codigo_turma: rows[0].codigo_turma,
      professor: rows[0].professor_id ? {
        id: rows[0].professor_id,
        nome: rows[0].professor_nome
      } : null
    };
  }
}

module.exports = new AlunosRepository();
