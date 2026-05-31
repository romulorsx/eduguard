const responsavelRepository = require('../repositories/responsavel.repository');
const bcrypt = require('bcrypt');

class ResponsavelService {
  async listAll() {
    return await responsavelRepository.findAll();
  }

  async getById(id) {
    const responsavel = await responsavelRepository.findById(id);
    if (!responsavel) throw new Error('Responsável não encontrado');
    const alunos = await responsavelRepository.findAlunos(id);
    return { ...responsavel, alunos };
  }

  async create(data) {
    if (!data.nome || !data.cpf || !data.email) {
      throw new Error('Campos obrigatórios: nome, cpf, email');
    }

    if (!data.senha) {
      throw new Error('A senha é obrigatória para cadastro do responsável');
    }

    const existe = await responsavelRepository.findByCpfOrEmail(data.cpf, data.email);
    if (existe) {
      throw new Error('Este e-mail ou CPF já está cadastrado no sistema.');
    }

    data.senha = await bcrypt.hash(data.senha, 10);
    return await responsavelRepository.create(data);
  }

  async update(id, data) {
    const responsavel = await responsavelRepository.findById(id);
    if (!responsavel) throw new Error('Responsável não encontrado');

    const existe = await responsavelRepository.findByCpfOrEmail(data.cpf, data.email);
    if (existe && existe.id !== parseInt(id)) {
      throw new Error('Este e-mail ou CPF já está cadastrado no sistema.');
    }

    if (data.senha) {
      data.senha = await bcrypt.hash(data.senha, 10);
    } else {
      delete data.senha;
    }

    return await responsavelRepository.update(id, data);
  }

  async vincularAluno(idResponsavel, idAluno) {
    if (!idResponsavel || !idAluno) throw new Error('Dados inválidos para vínculo');
    return await responsavelRepository.vincularAluno(idResponsavel, idAluno);
  }

  async desvincularAluno(idResponsavel, idAluno) {
    return await responsavelRepository.desvincularAluno(idResponsavel, idAluno);
  }
}

module.exports = new ResponsavelService();
