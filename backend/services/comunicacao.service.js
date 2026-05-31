const comunicacaoRepo = require('../repositories/comunicacao.repository');
const turmasRepo = require('../repositories/turmas.repository');
const alunosRepo = require('../repositories/alunos.repository');
const { sendPushNotification } = require('../utils/notification');

class ComunicacaoService {
  async listAll(id_instituicao) {
    return await comunicacaoRepo.findAll(id_instituicao);
  }

  async getById(id) {
    const aviso = await comunicacaoRepo.findById(id);
    if (!aviso) throw new Error('Aviso não encontrado');
    return aviso;
  }

  async publicar(data) {
    // RN-012
    if (!data.titulo || !data.conteudo) {
      throw new Error('Título e conteúdo são obrigatórios');
    }

    const id = await comunicacaoRepo.create(data);

    // RN-010 Notificar responsáveis
    try {
      if (data.id_turma) {
        console.log('Notificação simulada enviada para a turma ' + (data.id_turma));
      } else if (data.tipo_destino === 'RESPONSAVEIS_ESPECIFICOS' && data.responsaveis && Array.isArray(data.responsaveis)) {
        for (const respId of data.responsaveis) {
          await comunicacaoRepo.linkResponsavel(id.id, respId);
        }
        console.log('Notificação simulada enviada para responsáveis da criança selecionada.');
      } else {
        console.log('Notificação simulada enviada para todas as turmas.');
      }
    } catch (err) {
      console.error('Erro ao simular notificação:', err.message);
    }

    return id;
  }

  async update(id, data) {
    if (!data.titulo || !data.conteudo) {
      throw new Error('Título e conteúdo são obrigatórios');
    }
    
    // We update the table Aviso
    const result = await comunicacaoRepo.update(id, data);
    
    if (data.tipo_destino === 'RESPONSAVEIS_ESPECIFICOS' && data.responsaveis && Array.isArray(data.responsaveis)) {
      await comunicacaoRepo.clearResponsaveis(id);
      for (const respId of data.responsaveis) {
        await comunicacaoRepo.linkResponsavel(id, respId);
      }
    }
    
    return result;
  }
}

module.exports = new ComunicacaoService();
