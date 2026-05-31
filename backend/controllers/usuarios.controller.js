const usuariosService = require('../services/usuarios.service');
const { registrarLog, buscarNomeFuncionario } = require('../utils/logSistema');

class UsuariosController {
  async listAll(req, res, next) {
    try {
      const { id_instituicao } = req.user;
      const usuarios = await usuariosService.listAll(id_instituicao);
      res.json(usuarios);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const usuario = await usuariosService.getById(req.params.id);
      res.json(usuario);
    } catch (err) {
      if (err.message === 'Usuário não encontrado') return res.status(404).json({ erro: err.message });
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      req.body.id_instituicao = req.user.id_instituicao;
      if (req.file) {
        req.body.foto_url = `/uploads/fotos/${req.file.filename}`;
      }
      const usuario = await usuariosService.create(req.body);
      await registrarLog({
        tipo: 'FUNCIONARIO', acao: 'Cadastro',
        descricao: `${req.user.nome || req.user.email} cadastrou o integrante da equipe ${req.body.nome}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Funcionário', id_entidade: usuario.id
      });
      res.status(201).json(usuario);
    } catch (err) {
      if (err.message.includes('obrigatórios') || err.message.includes('já cadastrado')) {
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
      const usuario = await usuariosService.update(req.params.id, req.body);
      await registrarLog({
        tipo: 'FUNCIONARIO', acao: 'Edição',
        descricao: `${req.user.nome || req.user.email} editou os dados de integrante da equipe ${usuario.nome}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Funcionário', id_entidade: parseInt(req.params.id)
      });
      res.json(usuario);
    } catch (err) {
      next(err);
    }
  }

  async toggleStatus(req, res, next) {
    try {
      const funcUpdated = await usuariosService.toggleStatus(req.params.id);
      const acao = funcUpdated.ativo ? 'Ativação' : 'Inativação';
      const verbo = funcUpdated.ativo ? 'ativou' : 'inativou';
      
      await registrarLog({
        tipo: 'FUNCIONARIO', acao: acao,
        descricao: `${req.user.nome || req.user.email} ${verbo} o integrante da equipe ${funcUpdated.nome}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Funcionário', id_entidade: parseInt(req.params.id)
      });
      res.json({ mensagem: `Usuário ${funcUpdated.ativo ? 'ativado' : 'inativado'} com sucesso`, ativo: funcUpdated.ativo });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new UsuariosController();
