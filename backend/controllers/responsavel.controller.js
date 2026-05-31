const responsavelService = require('../services/responsavel.service');
const { registrarLog, buscarNomeAluno, buscarNomeResponsavel } = require('../utils/logSistema');

class ResponsavelController {
  async listAll(req, res, next) {
    try {
      const responsaveis = await responsavelService.listAll();
      res.json(responsaveis);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const responsavel = await responsavelService.getById(req.params.id);
      res.json(responsavel);
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      if (req.file) {
        req.body.foto_url = `/uploads/fotos/${req.file.filename}`;
      }
      const result = await responsavelService.create(req.body);
      await registrarLog({
        tipo: 'RESPONSAVEL', acao: 'Cadastro',
        descricao: `${req.user.nome || req.user.email} cadastrou a pessoa responsável ${req.body.nome}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Responsável', id_entidade: result.id
      });
      res.status(201).json({ message: 'Responsável cadastrado com sucesso', responsavel: result });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      if (req.file) {
        req.body.foto_url = `/uploads/fotos/${req.file.filename}`;
      }
      const result = await responsavelService.update(req.params.id, req.body);
      await registrarLog({
        tipo: 'RESPONSAVEL', acao: 'Edição',
        descricao: `${req.user.nome || req.user.email} editou os dados da pessoa responsável ${result.nome}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Responsável', id_entidade: parseInt(req.params.id)
      });
      res.json({ message: 'Responsável atualizado com sucesso', responsavel: result });
    } catch (err) {
      next(err);
    }
  }

  async vincularAluno(req, res, next) {
    try {
      const { id } = req.params;
      const { id_aluno } = req.body;
      await responsavelService.vincularAluno(id, id_aluno);
      const nomeResp = await buscarNomeResponsavel(id);
      const nomeAluno = await buscarNomeAluno(id_aluno);
      await registrarLog({
        tipo: 'RESPONSAVEL', acao: 'Vínculo de Aluno',
        descricao: `${req.user.nome || req.user.email} vinculou a criança ${nomeAluno} à pessoa responsável ${nomeResp}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Responsável', id_entidade: parseInt(id)
      });
      res.status(201).json({ mensagem: 'Aluno vinculado com sucesso' });
    } catch (err) {
      next(err);
    }
  }

  async desvincularAluno(req, res, next) {
    try {
      const { id, idAluno } = req.params;
      await responsavelService.desvincularAluno(id, idAluno);
      const nomeResp = await buscarNomeResponsavel(id);
      const nomeAluno = await buscarNomeAluno(idAluno);
      await registrarLog({
        tipo: 'RESPONSAVEL', acao: 'Desvínculo de Aluno',
        descricao: `${req.user.nome || req.user.email} removeu o vínculo da criança ${nomeAluno} com a pessoa responsável ${nomeResp}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Responsável', id_entidade: parseInt(id)
      });
      res.json({ mensagem: 'Aluno desvinculado com sucesso' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ResponsavelController();
