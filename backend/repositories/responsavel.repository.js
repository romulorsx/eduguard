const pool = require('../config/database');

class ResponsavelRepository {
  async findAll() {
    const query = `
      SELECT idresponsavel as id, nome, cpf, celular, descricaotipo, ativo, email, master, Foto as foto_url 
      FROM Responsavel 
      ORDER BY nome
    `;
    const { rows } = await pool.query(query);
    return rows;
  }

  async findById(id) {
    const query = `
      SELECT idresponsavel as id, nome, cpf, celular, descricaotipo, ativo, email, master, Foto as foto_url 
      FROM Responsavel 
      WHERE idresponsavel = $1
    `;
    const { rows } = await pool.query(query, [id]);
    
    if (!rows[0]) return undefined;

    const normalizeFoto = (foto) => {
      if (!foto) return null;
      if (Buffer.isBuffer(foto)) return foto.toString('utf8');
      if (foto.type === 'Buffer' && Array.isArray(foto.data)) return Buffer.from(foto.data).toString('utf8');
      return String(foto);
    };

    rows[0].foto_url = normalizeFoto(rows[0].foto_url);
    return rows[0];
  }

  async findByCpfOrEmail(cpf, email) {
    const query = `
      SELECT idresponsavel as id FROM Responsavel 
      WHERE cpf = $1 OR email = $2
    `;
    const { rows } = await pool.query(query, [cpf, email]);
    return rows[0];
  }

  async create(data) {
    const query = `
      INSERT INTO Responsavel (nome, cpf, celular, descricaotipo, email, master, Foto, Senha, ativo)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true)
      RETURNING idresponsavel as id, nome, cpf, email, Foto as foto_url
    `;
    const values = [
      data.nome, 
      data.cpf, 
      data.celular, 
      data.descricao_tipo || 'Outro', 
      data.email, 
      data.master || false,
      data.foto_url || null,
      data.senha || null
    ];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  async update(id, data) {
    const query = `
      UPDATE Responsavel
      SET nome = COALESCE($1, nome),
          celular = COALESCE($2, celular),
          descricaotipo = COALESCE($3, descricaotipo),
          email = COALESCE($4, email),
          master = COALESCE($5, master),
          cpf = COALESCE($6, cpf),
          Foto = COALESCE($7, Foto),
          Senha = COALESCE($8, Senha)
      WHERE idresponsavel = $9
      RETURNING idresponsavel as id, nome, email, Foto as foto_url
    `;
    const values = [
      data.nome,
      data.celular,
      data.descricao_tipo,
      data.email,
      data.master,
      data.cpf,
      data.foto_url || null,
      data.senha || null,
      id
    ];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  async findAlunos(idResponsavel) {
    const query = `
      SELECT a.IdAluno as id, a.Nome as nome, a.Matricula as matricula, a.DataNascimento as data_nascimento, a.Foto as foto_url
      FROM Aluno a
      JOIN ResponsavelAluno ra ON a.IdAluno = ra.IdAluno
      WHERE ra.IdResponsavel = $1 AND a.Ativo = true
    `;
    const { rows } = await pool.query(query, [idResponsavel]);
    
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

  async vincularAluno(idResponsavel, idAluno) {
    const query = `
      INSERT INTO ResponsavelAluno (IdResponsavel, IdAluno)
      VALUES ($1, $2)
      ON CONFLICT DO NOTHING
    `;
    await pool.query(query, [idResponsavel, idAluno]);
  }

  async desvincularAluno(idResponsavel, idAluno) {
    const query = `
      DELETE FROM ResponsavelAluno
      WHERE IdResponsavel = $1 AND IdAluno = $2
    `;
    await pool.query(query, [idResponsavel, idAluno]);
  }
}

module.exports = new ResponsavelRepository();
