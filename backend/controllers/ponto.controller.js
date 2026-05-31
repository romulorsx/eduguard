const pontoService = require('../services/ponto.service');
const { registrarLog, buscarNomeAluno, buscarNomeResponsavel } = require('../utils/logSistema');

class PontoController {
  async registrarEntrada(req, res, next) {
    try {
      const data = {
        id_aluno: req.body.id_aluno,
        id_funcionario_entrada: req.user.id,
        data: req.body.data || new Date().toISOString().split('T')[0],
        hora_entrada: req.body.hora || new Date().toTimeString().split(' ')[0],
        observacao: req.body.observacao
      };
      const result = await pontoService.registrarEntrada(data);
      const nomeAluno = await buscarNomeAluno(req.body.id_aluno);
      await registrarLog({
        tipo: 'PONTO', acao: 'Entrada',
        descricao: `${req.user.nome || req.user.email} registrou a entrada da criança ${nomeAluno}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aluno', id_entidade: parseInt(req.body.id_aluno)
      });
      res.status(201).json(result);
    } catch (err) {
      if (err.message.includes('futuro') || err.message.includes('já registrada')) {
        return res.status(400).json({ erro: err.message });
      }
      next(err);
    }
  }

  async registrarSaida(req, res, next) {
    try {
      const data = {
        id_aluno: req.body.id_aluno,
        id_funcionario_saida: req.user.id,
        id_responsavel_saida: req.body.id_responsavel_saida,
        data: req.body.data || new Date().toISOString().split('T')[0],
        hora_saida: req.body.hora || new Date().toTimeString().split(' ')[0],
        observacao: req.body.observacao
      };
      const result = await pontoService.registrarSaida(data);
      const nomeAluno = await buscarNomeAluno(req.body.id_aluno);
      const nomeResp = await buscarNomeResponsavel(req.body.id_responsavel_saida);
      await registrarLog({
        tipo: 'PONTO', acao: 'Saída',
        descricao: `${req.user.nome || req.user.email} liberou a saída da criança ${nomeAluno} para a pessoa responsável ${nomeResp}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aluno', id_entidade: parseInt(req.body.id_aluno)
      });
      res.status(201).json(result);
    } catch (err) {
      return res.status(400).json({ erro: err.message });
    }
  }

  async getPresencaDia(req, res, next) {
    try {
      const dataStr = req.query.data || new Date().toISOString().split('T')[0];
      const result = await pontoService.getPresencaDia(dataStr, req.user.id_instituicao);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async getHistorico(req, res, next) {
    try {
      const { id } = req.params;
      const { de, ate } = req.query;
      const result = await pontoService.getHistorico(id, de, ate);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async validarResponsavel(req, res, next) {
    try {
      const { id_aluno, cpf } = req.body;
      const result = await pontoService.validarResponsavelPorCpf(id_aluno, cpf);
      if (result.permitido) {
        res.json(result);
      } else {
        res.status(400).json(result);
      }
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new PontoController();
