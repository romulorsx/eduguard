const alunosService = require('../services/alunos.service');
const { registrarLog, buscarNomeAluno, buscarNomeResponsavel } = require('../utils/logSistema');

class AlunosController {
  async listAll(req, res, next) {
    try {
      const { id_instituicao } = req.user;
      const filters = req.query; // ex: id_turma
      const alunos = await alunosService.listAll(id_instituicao, filters);
      res.json(alunos);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const aluno = await alunosService.getById(req.params.id);
      res.json(aluno);
    } catch (err) {
      if (err.message === 'Aluno não encontrado') return res.status(404).json({ erro: err.message });
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      req.body.id_instituicao = req.user.id_instituicao;
      if (req.file) {
        req.body.foto_url = `/uploads/fotos/${req.file.filename}`;
      }
      const aluno = await alunosService.create(req.body);
      await registrarLog({
        tipo: 'ALUNO', acao: 'Cadastro',
        descricao: `${req.user.nome || req.user.email} cadastrou a criança ${req.body.nome}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aluno', id_entidade: aluno.id
      });
      res.status(201).json(aluno);
    } catch (err) {
      if (err.message.includes('obrigatórios') || err.message.includes('já existe')) {
        return res.status(400).json({ erro: err.message });
      }
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      if (req.file) {
        req.body.foto_url = `/uploads/fotos/${req.file.filename}`;
      }
      const aluno = await alunosService.update(req.params.id, req.body);
      await registrarLog({
        tipo: 'ALUNO', acao: 'Edição',
        descricao: `${req.user.nome || req.user.email} editou os dados da criança ${aluno.nome}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aluno', id_entidade: parseInt(req.params.id)
      });
      res.json(aluno);
    } catch (err) {
      next(err);
    }
  }

  async vincularResponsavel(req, res, next) {
    try {
      const { id } = req.params; // id_aluno
      req.body.id_aluno = id;
      await alunosService.vincularResponsavel(req.body);
      const nomeAluno = await buscarNomeAluno(id);
      const nomeResp = await buscarNomeResponsavel(req.body.id_responsavel);
      await registrarLog({
        tipo: 'ALUNO', acao: 'Vínculo de Responsável',
        descricao: `${req.user.nome || req.user.email} vinculou a pessoa responsável ${nomeResp} à criança ${nomeAluno}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aluno', id_entidade: parseInt(id)
      });
      res.status(201).json({ mensagem: 'Responsável vinculado com sucesso' });
    } catch (err) {
      next(err);
    }
  }

  async desvincularResponsavel(req, res, next) {
    try {
      const { id, idResp } = req.params;
      await alunosService.desvincularResponsavel(idResp, id);
      const nomeAluno = await buscarNomeAluno(id);
      const nomeResp = await buscarNomeResponsavel(idResp);
      await registrarLog({
        tipo: 'ALUNO', acao: 'Desvínculo de Responsável',
        descricao: `${req.user.nome || req.user.email} removeu o vínculo da pessoa responsável ${nomeResp} com a criança ${nomeAluno}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aluno', id_entidade: parseInt(id)
      });
      res.json({ mensagem: 'Responsável desvinculado' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AlunosController();
