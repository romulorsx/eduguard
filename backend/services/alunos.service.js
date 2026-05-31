const alunosRepo = require('../repositories/alunos.repository');

class AlunosService {
  async listAll(id_instituicao, filters) {
    return await alunosRepo.findAll(id_instituicao, filters);
  }

  async getById(id) {
    const aluno = await alunosRepo.findById(id);
    if (!aluno) throw new Error('Aluno não encontrado');
    const responsaveis = await alunosRepo.findResponsaveis(id);
    const turma = await alunosRepo.findTurma(id);
    return { ...aluno, responsaveis, turma };
  }

  async create(data) {
    if (!data.nome || !data.matricula || !data.data_nascimento) {
      throw new Error('Nome, matrícula e data de nascimento são obrigatórios');
    }
    const exists = await alunosRepo.findByMatricula(data.matricula, data.id_instituicao);
    if (exists) throw new Error('Matrícula já existe nesta instituição');

    return await alunosRepo.create(data);
  }

  async update(id, data) {
    return await alunosRepo.update(id, data);
  }

  async vincularResponsavel(data) {
    if (!data.id_responsavel || !data.id_aluno) throw new Error('Dados inválidos para vínculo');
    return await alunosRepo.vincularResponsavel(data);
  }

  async desvincularResponsavel(id_responsavel, id_aluno) {
    return await alunosRepo.desvincularResponsavel(id_responsavel, id_aluno);
  }
}

module.exports = new AlunosService();
