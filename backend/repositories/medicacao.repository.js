const db = require('../config/database');

class MedicacaoRepository {
  async findByAluno(idAluno) {
    const query = `
      SELECT idMedicacao as id, Nome as nome_medicamento, Dosagem as dosagem, 
             DescFrequencia as frequencia, DataIni as data_inicio, DataFim as data_fim, Receita as receita_url
      FROM Medicacao
      WHERE idAluno = $1
      ORDER BY DataIni DESC
    `;
    const { rows } = await db.query(query, [idAluno]);
    return rows;
  }

  async findById(id) {
    const query = `
      SELECT idMedicacao as id, Nome as nome_medicamento, Dosagem as dosagem, 
             DescFrequencia as frequencia, DataIni as data_inicio, DataFim as data_fim, Receita as receita_url, idAluno as id_aluno
      FROM Medicacao
      WHERE idMedicacao = $1
    `;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }

  async create(data) {
    const query = `
      INSERT INTO Medicacao (idAluno, idResponsavel, Nome, Dosagem, DescFrequencia, Receita, DataIni, DataFim, Diario)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true)
      RETURNING idMedicacao as id
    `;
    // We treat 'receita' as null bytea here or the path string if bytea is relaxed to text, but the schema says BYTEA. 
    // In node-postgres, strings are auto-cast to bytea for simple inserts.
    const values = [
      data.id_aluno, 
      data.id_responsavel, 
      data.nome_medicamento, 
      data.dosagem, 
      data.frequencia, 
      data.receita_url, 
      data.data_inicio, 
      data.data_fim
    ];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async update(id, data) {
    const query = `
      UPDATE Medicacao
      SET Nome = COALESCE($1, Nome),
          Dosagem = COALESCE($2, Dosagem),
          DataFim = COALESCE($3, DataFim)
      WHERE idMedicacao = $4
      RETURNING idMedicacao as id
    `;
    const values = [data.nome_medicamento, data.dosagem, data.data_fim, id];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async registrarAdministracao(data) {
    const query = `
      INSERT INTO AdministracaoMedicacao (IdMedicacao, IdFuncionario, Data, Hora, Status, Observacao, DataHoraSysDate)
      VALUES ($1, $2, CURRENT_DATE, CURRENT_TIME, $3, $4, NOW())
      RETURNING IdAdministracaoMedicacao as id
    `;
    const values = [data.id_medicacao, data.id_funcionario, data.status || 'Administrada', data.observacao || null];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async findAdministracoes(idMedicacao) {
    const query = `
      SELECT IdAdministracaoMedicacao as id, Data as data, Hora as hora, 
             f.Nome as funcionario
      FROM AdministracaoMedicacao am
      JOIN Funcionario f ON am.IdFuncionario = f.IdFuncionario
      WHERE IdMedicacao = $1
      ORDER BY DataHoraSysDate DESC
    `;
    const { rows } = await db.query(query, [idMedicacao]);
    return rows;
  }
}

module.exports = new MedicacaoRepository();
