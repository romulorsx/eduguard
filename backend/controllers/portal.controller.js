const db = require('../config/database');

class PortalController {
  async getMeusAlunos(req, res, next) {
    try {
      const idResponsavel = req.user.id;
      const query = `
        SELECT a.IdAluno as id, a.Nome as nome, a.Foto as foto_url, 
               t.CodigoTurma as nome_turma, t.IdTurma as id_turma
        FROM Aluno a
        JOIN ResponsavelAluno ra ON a.IdAluno = ra.IdAluno
        LEFT JOIN Enturmacao e ON a.IdAluno = e.IdAluno
        LEFT JOIN Turma t ON e.IdTurma = t.IdTurma
        WHERE ra.IdResponsavel = $1 AND a.Ativo = true
      `;
      const { rows } = await db.query(query, [idResponsavel]);
      res.json(rows);
    } catch (err) {
      next(err);
    }
  }

  async getResumoAluno(req, res, next) {
    try {
      const idResponsavel = req.user.id;
      const idAluno = req.params.id;
      
      // Verify if the responsavel is linked to this student
      const checkQuery = `SELECT 1 FROM ResponsavelAluno WHERE IdResponsavel = $1 AND IdAluno = $2`;
      const checkRes = await db.query(checkQuery, [idResponsavel, idAluno]);
      if (checkRes.rows.length === 0) {
        return res.status(403).json({ erro: 'Acesso negado' });
      }

      // Rotina
      const queryRotina = `
        SELECT r.IdRotinaChecklist as id, c.Descricao as checklist, r.DataHoraSys as data_hora, 
               r.RotinaFeita as realizado, r.ObsDeNao as observacao, f.Nome as nome_funcionario
        FROM RotinaChecklist r
        JOIN Checklist c ON r.IdChecklist = c.IdChecklist
        LEFT JOIN Funcionario f ON r.IdFuncionario = f.IdFuncionario
        WHERE r.IdAluno = $1 AND DATE(r.DataHoraSys) = CURRENT_DATE
      `;
      const { rows: rotina } = await db.query(queryRotina, [idAluno]);

      // Ponto (Entrada/Saida)
      const queryPonto = `
        SELECT e.IdEntradaSaida as id, e.Descricao as status, e.DataHoraSys as data_hora,
               r.Nome as nome_responsavel
        FROM EntradaSaida e
        LEFT JOIN Responsavel r ON e.IdResponsavel = r.IdResponsavel
        WHERE e.IdAluno = $1 AND DATE(e.DataHoraSys) = CURRENT_DATE
      `;
      const { rows: ponto } = await db.query(queryPonto, [idAluno]);

      // Medicacao
      const queryMed = `
        SELECT am.IdAdministracaoMedicacao as id, am.DataHoraSysDate as data_hora, 
               m.Nome as nome_medicamento, am.HoraInfo as hora_info,
               f.Nome as nome_funcionario
        FROM AdministracaoMedicacao am
        JOIN Medicacao m ON am.IdMedicacao = m.IdMedicacao
        LEFT JOIN Funcionario f ON am.IdFuncionario = f.IdFuncionario
        WHERE m.IdAluno = $1 AND DATE(am.DataHoraSysDate) = CURRENT_DATE
      `;
      const { rows: medicacoes } = await db.query(queryMed, [idAluno]);

      res.json({ rotina, ponto, medicacoes });
    } catch (err) {
      next(err);
    }
  }

  async getMeusComunicados(req, res, next) {
    try {
      const idResponsavel = req.user.id;
      // Get all turmas for the responsavel's children
      const queryTurmas = `
        SELECT e.IdTurma FROM Enturmacao e
        JOIN ResponsavelAluno ra ON e.IdAluno = ra.IdAluno
        WHERE ra.IdResponsavel = $1
      `;
      const resTurmas = await db.query(queryTurmas, [idResponsavel]);
      const turmas = resTurmas.rows.map(r => r.idturma);

      let queryCond = `(a.IdTurma IS NULL AND a.IdAluno IS NULL)`; // Todas as turmas
      let values = [idResponsavel];
      
      if (turmas.length > 0) {
        queryCond += ` OR a.IdTurma = ANY($2::int[])`;
        values.push(turmas);
      }

      const queryAvisos = `
        SELECT DISTINCT a.IdAviso as id, a.Titulo as titulo, a.Descricao as conteudo, 
               a.DataEntrada as data_publicacao, t.CodigoTurma as turma, al.Nome as aluno_nome
        FROM Aviso a
        LEFT JOIN Turma t ON a.IdTurma = t.IdTurma
        LEFT JOIN Aluno al ON a.IdAluno = al.IdAluno
        LEFT JOIN AvisoResponsavel ar ON a.IdAviso = ar.IdAviso
        WHERE (${queryCond}) OR (ar.IdResponsavel = $1)
        ORDER BY a.DataEntrada DESC
      `;
      const { rows: avisos } = await db.query(queryAvisos, values);
      res.json(avisos);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new PortalController();
