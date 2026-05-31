const medicacaoService = require('../services/medicacao.service');
const { registrarLog, buscarNomeAluno, buscarNomeMedicacao, buscarNomeResponsavel } = require('../utils/logSistema');

class MedicacaoController {
  async listByAluno(req, res, next) {
    try {
      const { id_aluno } = req.params;
      const result = await medicacaoService.listByAluno(id_aluno);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async historicoAdministracoes(req, res, next) {
    try {
      const db = require('../config/database');
      const { id_aluno } = req.params;
      // Get period from query if needed, or default to all
      const query = `
        SELECT am.IdAdministracaoMedicacao as id, 
               am.Data as data, 
               am.Hora as hora, 
               am.DataHoraSysDate as data_hora,
               'MEDICACAO' as tipo, 
               m.Nome as nome_medicacao,
               m.Dosagem as dosagem,
               am.Status as status,
               f.Nome as responsavel_acao
        FROM AdministracaoMedicacao am
        JOIN Medicacao m ON am.IdMedicacao = m.IdMedicacao
        LEFT JOIN Funcionario f ON am.IdFuncionario = f.IdFuncionario
        WHERE m.IdAluno = $1
        ORDER BY am.DataHoraSysDate DESC
      `;
      const { rows } = await db.query(query, [id_aluno]);
      res.json(rows);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await medicacaoService.getById(id);
      res.json(result);
    } catch (err) {
      if (err.message === 'Medicação não encontrada') return res.status(404).json({ erro: err.message });
      next(err);
    }
  }

  async agendar(req, res, next) {
    try {
      if (req.user.tipo === 'responsavel') {
        req.body.id_responsavel = req.user.id;
      }
      // If photo uploaded via multer, the path will be in req.file.filename
      if (req.file) {
        req.body.receita_url = `/uploads/receitas/${req.file.filename}`;
      }

      const result = await medicacaoService.agendar(req.body);
      const nomeAluno = await buscarNomeAluno(req.body.id_aluno);
      
      let respDesc = '';
      if (req.body.id_responsavel) {
        const nomeResp = await buscarNomeResponsavel(req.body.id_responsavel);
        respDesc = ` solicitada pela pessoa responsável ${nomeResp}`;
      }
      
      await registrarLog({
        tipo: 'MEDICACAO', acao: 'Agendamento',
        descricao: `${req.user.nome || req.user.email} cadastrou a medicação "${req.body.nome_medicamento || 'medicação'}" para a criança ${nomeAluno}${respDesc}.`,
        id_funcionario: req.user.tipo === 'funcionario' ? req.user.id : null,
        id_instituicao: req.user.id_instituicao,
        entidade: 'Medicação', id_entidade: result?.id || null
      });
      res.status(201).json(result);
    } catch (err) {
      return res.status(400).json({ erro: err.message });
    }
  }

  async update(req, res, next) {
    try {
      const result = await medicacaoService.update(req.params.id, req.body);
      const nomeMed = await buscarNomeMedicacao(req.params.id);
      await registrarLog({
        tipo: 'MEDICACAO', acao: 'Edição',
        descricao: `${req.user.nome || req.user.email} editou a medicação ${nomeMed}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Medicação', id_entidade: parseInt(req.params.id)
      });
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async administrar(req, res, next) {
    try {
      const data = {
        id_medicacao: req.params.id,
        id_funcionario: req.user.id,
        data_hora: req.body.data_hora || new Date().toISOString(),
        status: req.body.status,
        observacao: req.body.observacao
      };
      const result = await medicacaoService.administrar(data);
      const nomeMed = await buscarNomeMedicacao(req.params.id);
      
      // Attempt to get the student's name by fetching the medication record
      let alunoDesc = '';
      try {
        const medicacaoObj = await medicacaoService.getById(req.params.id);
        if (medicacaoObj && medicacaoObj.id_aluno) {
          const nomeAluno = await buscarNomeAluno(medicacaoObj.id_aluno);
          alunoDesc = ` para a criança ${nomeAluno}`;
        }
      } catch (e) { /* ignore */ }

      await registrarLog({
        tipo: 'MEDICACAO', acao: 'Administração',
        descricao: `${req.user.nome || req.user.email} administrou a medicação ${nomeMed}${alunoDesc} — Status: ${req.body.status || 'registrada'}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Medicação', id_entidade: parseInt(req.params.id)
      });
      res.status(201).json(result);
    } catch (err) {
      return res.status(400).json({ erro: err.message });
    }
  }
}

module.exports = new MedicacaoController();
