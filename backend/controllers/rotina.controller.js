const rotinaService = require('../services/rotina.service');
const { registrarLog, buscarNomeAluno } = require('../utils/logSistema');

class RotinaController {
  async getByAlunoAndDate(req, res, next) {
    try {
      const { id } = req.params;
      const dataStr = req.query.data || new Date().toISOString().split('T')[0];
      const de = req.query.de;
      const ate = req.query.ate;
      
      const result = await rotinaService.getByAlunoAndDate(id, dataStr, de, ate);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async registrar(req, res, next) {
    try {
      req.body.id_funcionario = req.user.id;
      if (!req.body.data) req.body.data = new Date().toISOString().split('T')[0];
      if (!req.body.hora) req.body.hora = new Date().toTimeString().split(' ')[0];

      const result = await rotinaService.registrar(req.body);
      const statusText = req.body.realizado ? 'Realizado' : 'Não realizado';
      
      const nomeAluno = await buscarNomeAluno(req.body.id_aluno);
      const tipoCapitalized = req.body.tipo ? req.body.tipo.charAt(0).toUpperCase() + req.body.tipo.slice(1) : 'Rotina';
      
      await registrarLog({
        tipo: 'ROTINA', acao: 'Registro',
        descricao: `${req.user.nome || req.user.email} registrou Rotina de ${tipoCapitalized} da criança ${nomeAluno} como ${statusText}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aluno', id_entidade: parseInt(req.body.id_aluno)
      });
      res.status(201).json(result);
    } catch (err) {
      return res.status(400).json({ erro: err.message });
    }
  }

  async corrigir(req, res, next) {
    try {
      req.body.id_funcionario = req.user.id;
      const result = await rotinaService.corrigir(req.params.id, req.body, req.user.funcao_nome);
      
      let nomeAluno = `ID ${result.id_aluno}`;
      if (result && result.id_aluno) {
        nomeAluno = await buscarNomeAluno(result.id_aluno);
      }
      
      const tipoCapitalized = result.tipo ? result.tipo.charAt(0).toUpperCase() + result.tipo.slice(1) : 'Rotina';
      const statusText = result.realizado ? 'Realizado' : 'Não realizado';
      
      await registrarLog({
        tipo: 'ROTINA', acao: 'Correção',
        descricao: `${req.user.nome || req.user.email} corrigiu a Rotina de ${tipoCapitalized} da criança ${nomeAluno} para ${statusText}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Rotina', id_entidade: parseInt(req.params.id)
      });
      res.json(result);
    } catch (err) {
      return res.status(400).json({ erro: err.message });
    }
  }
}

module.exports = new RotinaController();
