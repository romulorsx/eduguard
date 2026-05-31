const authService = require('../services/auth.service');
const { registrarLog } = require('../utils/logSistema');

class AuthController {
  async login(req, res, next) {
    try {
      const { email, senha } = req.body;
      if (!email || !senha) {
        return res.status(400).json({ erro: 'Email e senha são obrigatórios' });
      }
      const data = await authService.login(email, senha);
      // Log login after success
      await registrarLog({
        tipo: 'AUTH', acao: 'Login',
        descricao: `${data.user?.nome || email} realizou login no sistema.`,
        id_funcionario: data.user?.id || null,
        id_instituicao: null,
        entidade: 'Funcionário', id_entidade: data.user?.id || null
      });
      res.json(data);
    } catch (err) {
      if (err.message === 'Credenciais inválidas' || err.message === 'Usuário inativo') {
        return res.status(401).json({ erro: err.message });
      }
      next(err);
    }
  }

  async logout(req, res, next) {
    try {
      res.json({ mensagem: 'Logout realizado com sucesso' });
    } catch (err) {
      next(err);
    }
  }

  async verifyMfa(req, res, next) {
    try {
      // Stub MFA verification (Will return success for MVP without setup)
      res.json({ valid: true });
    } catch (err) {
      next(err);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const { id, tipo } = req.user;
      const data = req.body;
      const result = await authService.updateProfile(id, tipo, data);
      await registrarLog({
        tipo: 'PERFIL', acao: 'Edição de Perfil',
        descricao: `${req.user.nome || req.user.email} atualizou os próprios dados de perfil.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Funcionário', id_entidade: req.user.id
      });
      res.json(result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthController();
