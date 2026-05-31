const db = require('../config/database');

class ComunicacaoRepository {
  async findAll(idInstituicao) {
    const query = `
      SELECT 
        a.idAviso as id, 
        a.Titulo as titulo, 
        a.Descricao as conteudo, 
        a.DataEntrada as data_publicacao, 
        t.CodigoTurma as turma,
        al.Nome as aluno_nome,
        (
          SELECT string_agg(r.Nome, ', ')
          FROM AvisoResponsavel ar
          JOIN Responsavel r ON ar.IdResponsavel = r.IdResponsavel
          WHERE ar.IdAviso = a.idAviso
        ) as responsaveis,
        (
          SELECT json_agg(
            json_build_object(
              'id', rc.IdResposta,
              'id_responsavel', r.IdResponsavel,
              'nome_responsavel', r.Nome,
              'mensagem', rc.Mensagem,
              'data_hora', rc.DataHora
            ) ORDER BY rc.DataHora ASC
          )
          FROM RespostaComunicado rc
          JOIN Responsavel r ON rc.IdResponsavel = r.IdResponsavel
          WHERE rc.IdComunicado = a.idAviso
        ) as respostas
      FROM Aviso a
      LEFT JOIN Turma t ON a.IdTurma = t.IdTurma
      LEFT JOIN Aluno al ON a.IdAluno = al.IdAluno
      WHERE t.IdInstituicao = $1 OR t.IdTurma IS NULL
      ORDER BY a.DataEntrada DESC
    `;
    const { rows } = await db.query(query, [idInstituicao]);
    return rows;
  }

  async findById(id) {
    const query = `
      SELECT idAviso as id, Titulo as titulo, Descricao as conteudo
      FROM Aviso
      WHERE idAviso = $1
    `;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  }

  async create(data) {
    let dataEntrada = 'NOW()';
    let dataSaida = "NOW() + INTERVAL '7 days'";
    const values = [data.id_turma || null, data.titulo, data.conteudo, data.id_aluno || null];

    if (data.data_convocacao) {
      // Formats the Date correctly or keep using the date variable
      // Wait, let's just insert DataEntrada as the convocacao date for simplicity,
      // or if it's stored in a separate string, we can use $5
      dataEntrada = '$5';
      values.push(data.data_convocacao);
    } else {
      values.push(new Date().toISOString());
      dataEntrada = '$5';
    }

    const query = `
      INSERT INTO Aviso (IdTurma, Titulo, Descricao, IdAluno, DataEntrada, DataSaida, DataCadastro)
      VALUES ($1, $2, $3, $4, ${dataEntrada}, NOW() + INTERVAL '7 days', CURRENT_DATE)
      RETURNING idAviso as id
    `;
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async linkResponsavel(idAviso, idResponsavel) {
    const query = `
      INSERT INTO AvisoResponsavel (IdAviso, IdResponsavel)
      VALUES ($1, $2)
      ON CONFLICT DO NOTHING
    `;
    await db.query(query, [idAviso, idResponsavel]);
  }

  async createNotification(data) {
    const query = `
      INSERT INTO Notificacao (IdResponsavel, Titulo, Descricao, Visualizado, DataCriacao)
      VALUES ($1, $2, $3, false, NOW())
      RETURNING IdNotificacao as id
    `;
    const values = [data.id_responsavel, data.titulo, data.descricao];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async update(id, data) {
    const query = `
      UPDATE Aviso
      SET Titulo = COALESCE($1, Titulo),
          Descricao = COALESCE($2, Descricao),
          IdTurma = $3,
          IdAluno = $4
      WHERE idAviso = $5
      RETURNING idAviso as id
    `;
    const values = [data.titulo, data.conteudo, data.id_turma || null, data.id_aluno || null, id];
    const { rows } = await db.query(query, values);
    return rows[0];
  }

  async clearResponsaveis(idAviso) {
    const query = `DELETE FROM AvisoResponsavel WHERE IdAviso = $1`;
    await db.query(query, [idAviso]);
  }
}

module.exports = new ComunicacaoRepository();
