const bcrypt = require('bcrypt');
const usuariosRepo = require('../repositories/usuarios.repository');

class UsuariosService {
  async listAll(id_instituicao) {
    return await usuariosRepo.findAll(id_instituicao);
  }

  async getById(id) {
    const user = await usuariosRepo.findById(id);
    if (!user) throw new Error('Usuário não encontrado');
    return user;
  }

  async create(data) {
    // RN-012 obrigatórios
    if (!data.nome || !data.cpf || !data.email || !data.senha || !data.id_funcao || !data.matricula) {
      throw new Error('Campos obrigatórios: nome, cpf, email, senha, id_funcao, matricula');
    }

    // RN-013 unique email/cpf
    const existingEmail = await usuariosRepo.findByEmail(data.email);
    if (existingEmail) throw new Error('Email já cadastrado');

    const existingCpf = await usuariosRepo.findByCpf(data.cpf);
    if (existingCpf) throw new Error('CPF já cadastrado');

    let funcaoId = data.id_funcao;
    if (!funcaoId && data.funcao) {
      funcaoId = await usuariosRepo.getFuncaoIdByName(data.funcao);
      if (!funcaoId) throw new Error('Função inválida');
    }

    const senha_hash = await bcrypt.hash(data.senha || 'Edu@2026', 10);

    const userData = {
      ...data,
      id_funcao: funcaoId,
      senha: senha_hash
    };

    return await usuariosRepo.createFuncionario(userData);
  }

  async update(id, data) {
    if (data.senha) {
      data.senha = await bcrypt.hash(data.senha, 10);
    }
    return await usuariosRepo.updateFuncionario(id, data);
  }

  async toggleStatus(id) {
    return await usuariosRepo.toggleStatusFuncionario(id);
  }
}

module.exports = new UsuariosService();
