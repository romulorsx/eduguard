const db = require('../config/database');

class UsuariosRepository {
  async findAll(idInstituicao) {
    const query = `
      SELECT f.IdFuncionario as id, f.Nome as nome, f.CPF as cpf, f.Email as email, 
             f.Foto as foto_url, f.Ativo as ativo, ff.DescricaoFuncao as funcao,
             f.IdFuncao as id_funcao, f.DataNascimento as data_nascimento,
             f.DataAdmissao as data_admissao, f.MatriculaFuncionario as matricula
      FROM Funcionario f
      JOIN FuncaoFuncionario ff ON f.IdFuncao = ff.IdFuncao
      WHERE f.IdInstituicao = $1
      ORDER BY f.Nome
    `;
    const { rows } = await db.query(query, [idInstituicao]);
    return rows;
  }

  async findById(id) {
    const query = `
      SELECT f.IdFuncionario as id, f.IdInstituicao as id_instituicao, f.Nome as nome, f.CPF as cpf, 
             f.Email as email, f.Foto as foto_url, f.Ativo as ativo, ff.DescricaoFuncao as funcao,
             f.IdFuncao as id_funcao, f.DataNascimento as data_nascimento,
             f.DataAdmissao as data_admissao, f.MatriculaFuncionario as matricula
      FROM Funcionario f
      JOIN FuncaoFuncionario ff ON f.IdFuncao = ff.IdFuncao
      WHERE f.IdFuncionario = $1
    `;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }

  async findByEmail(email) {
    const queryFunc = `
      SELECT f.IdFuncionario as id, f.IdInstituicao as id_instituicao, f.Nome as nome, f.CPF as cpf, 
             f.Email as email, f.Senha as senha_hash, f.Ativo as ativo, 
             ff.DescricaoFuncao as funcao, 'funcionario' as tipo, f.Foto as foto_url
      FROM Funcionario f
      JOIN FuncaoFuncionario ff ON f.IdFuncao = ff.IdFuncao
      WHERE f.Email = $1
    `;
    const { rows: rowsFunc } = await db.query(queryFunc, [email]);
    if (rowsFunc.length > 0) return rowsFunc[0];

    const queryResp = `
      SELECT IdResponsavel as id, Nome as nome, CPF as cpf, Email as email, 
             Senha as senha_hash, Ativo as ativo, 'responsavel' as tipo, Foto as foto_url
      FROM Responsavel
      WHERE Email = $1
    `;
    const { rows: rowsResp } = await db.query(queryResp, [email]);
    return rowsResp[0];
  }

  async findByCpf(cpf) {
    const queryFunc = `SELECT IdFuncionario as id FROM Funcionario WHERE CPF = $1`;
    const { rows: rowsFunc } = await db.query(queryFunc, [cpf]);
    if (rowsFunc.length > 0) return rowsFunc[0];

    const queryResp = `SELECT IdResponsavel as id FROM Responsavel WHERE CPF = $1`;
    const { rows: rowsResp } = await db.query(queryResp, [cpf]);
    return rowsResp[0];
  }

  async createFuncionario(data) {
    const query = `
      INSERT INTO Funcionario (IdInstituicao, IdFuncao, Nome, CPF, Email, Senha, MatriculaFuncionario, Ativo, DataAdmissao)
      VALUES ($1, $2, $3, $4, $5, $6, $7, true, CURRENT_DATE)
      RETURNING IdFuncionario as id, Nome as nome, Email as email
    `;
    const values = [data.id_instituicao, data.id_funcao, data.nome, data.cpf, data.email, data.senha, data.matricula];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async updateFuncionario(id, data) {
    const query = `
      UPDATE Funcionario
      SET IdFuncao = COALESCE($1, IdFuncao),
          Nome = COALESCE($2, Nome),
          CPF = COALESCE($3, CPF),
          Email = COALESCE($4, Email),
          MatriculaFuncionario = COALESCE($5, MatriculaFuncionario),
          DataNascimento = COALESCE($6, DataNascimento),
          Senha = COALESCE($7, Senha),
          DataAdmissao = COALESCE($8, DataAdmissao),
          Foto = COALESCE($9, Foto)
      WHERE IdFuncionario = $10
      RETURNING IdFuncionario as id, Nome as nome, Email as email, MatriculaFuncionario as matricula
    `;
    const values = [data.id_funcao, data.nome, data.cpf, data.email, data.matricula, data.data_nascimento, data.senha, data.data_admissao, data.foto_url, id];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async toggleStatusFuncionario(id) {
    const query = `UPDATE Funcionario SET Ativo = NOT Ativo WHERE IdFuncionario = $1 RETURNING IdFuncionario as id, Ativo as ativo, Nome as nome`;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }

  async getFuncaoIdByName(nome) {
    const query = `SELECT IdFuncao as id FROM FuncaoFuncionario WHERE DescricaoFuncao = $1`;
    const { rows } = await db.query(query, [nome]);
    return rows[0]?.id;
  }
}

module.exports = new UsuariosRepository();
