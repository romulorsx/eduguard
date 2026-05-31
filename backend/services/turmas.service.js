const turmasRepo = require('../repositories/turmas.repository');

class TurmasService {
  async listAll(id_instituicao) {
    return await turmasRepo.findAll(id_instituicao);
  }

  async getById(id) {
    const turma = await turmasRepo.findById(id);
    if (!turma) throw new Error('Turma não encontrada');
    const alunos = await turmasRepo.findAlunos(id);
    return { ...turma, alunos };
  }

  async create(data) {
    // Accept both frontend field names and legacy names
    data.nome = data.nome || data.codigo_turma;
    data.turno = data.turno || data.hora_ini || '07:00';
    
    if (!data.nome || !data.capacidade_maxima) {
      throw new Error('Código da turma e capacidade máxima são obrigatórios');
    }
    return await turmasRepo.create(data);
  }

  async update(id, data) {
    // Map frontend fields to repository fields
    data.nome = data.nome || data.codigo_turma;
    return await turmasRepo.update(id, data);
  }

  async vincularAluno(id_aluno, id_turma) {
    // RN: aluno só pode ficar em uma turma
    const turmaAtual = await turmasRepo.getTurmaDoAluno(id_aluno);
    if (turmaAtual && turmaAtual !== id_turma) {
      const logSistema = require('../utils/logSistema');
      await logSistema.registrarLog({
        tipo: 'TURMA',
        acao: 'Tentativa de Vínculo Bloqueada',
        descricao: `Tentativa de vincular aluno a nova turma bloqueada. Aluno já pertence a outra turma.`,
        id_entidade: id_aluno,
        entidade: 'Aluno'
      });
      throw new Error('Este aluno já está vinculado a outra turma. Remova-o da turma atual antes de adicioná-lo em uma nova turma.');
    }

    // RN-009: limite de capacidade
    const turma = await turmasRepo.findById(id_turma);
    if (!turma) throw new Error('Turma não encontrada');

    const totalAlunos = await turmasRepo.countAlunos(id_turma);
    if (totalAlunos >= turma.capacidade_maxima) {
      throw new Error('Capacidade máxima da turma atingida (RN-009)');
    }

    return await turmasRepo.vincularAluno(id_aluno, id_turma);
  }

  async desvincularAluno(id_aluno, id_turma) {
    return await turmasRepo.desvincularAluno(id_aluno, id_turma);
  }
}

module.exports = new TurmasService();
