const medicacaoRepo = require('../repositories/medicacao.repository');
const { sendPushNotification } = require('../utils/notification');

class MedicacaoService {
  async listByAluno(id_aluno) {
    return await medicacaoRepo.findByAluno(id_aluno);
  }

  async getById(id) {
    const med = await medicacaoRepo.findById(id);
    if (!med) throw new Error('Medicação não encontrada');
    const logs = await medicacaoRepo.findAdministracoes(id);
    return { ...med, administracoes: logs };
  }

  async agendar(data) {
    // RN-012 campos obrigatorios
    if (!data.id_aluno || !data.nome_medicamento || !data.dosagem || !data.frequencia || !data.data_inicio || !data.data_fim) {
      throw new Error('Preencha todos os campos obrigatórios (RN-012)');
    }
    // RN-007 receita
    if (!data.receita_url) {
      throw new Error('É obrigatório anexar a receita médica para cadastrar a medicação.');
    }

    if (data.data_inicio > data.data_fim) {
      throw new Error('Data de fim não pode ser anterior à data de início');
    }

    return await medicacaoRepo.create(data);
  }

  async update(id, data) {
    return await medicacaoRepo.update(id, data);
  }

  async administrar(data) {
    // RN-005
    const agora = new Date();
    const dataHora = new Date(data.data_hora);
    if (dataHora > agora) {
      throw new Error('Não é permitido registrar ações com horário futuro.');
    }

    const med = await medicacaoRepo.findById(data.id_medicacao);
    if (!med) throw new Error('Medicação não encontrada');

    // Check for duplicate administration (same medication in last 30 min / same time)
    const administracoes = await medicacaoRepo.findAdministracoes(data.id_medicacao);
    
    const recentAdmin = administracoes.find(a => {
      // For exactly same time or very close interval. We'll check if it's within 30 mins to avoid double tap,
      // but let's change the error message as requested.
      const adminTime = new Date(a.data_hora || `${a.data}T${a.hora}`);
      return (Math.abs(dataHora - adminTime)) < 30 * 60 * 1000;
    });
    
    if (recentAdmin) {
      throw new Error('Esta medicação já foi administrada neste horário.');
    }

    const result = await medicacaoRepo.registrarAdministracao(data);

    // RN-010 Notificação Simulada
    try {
      console.log(`Notificação simulada enviada para responsáveis sobre a medicação ${med.nome_medicamento}.`);
    } catch (err) {
      console.error('Erro ao simular notificação:', err.message);
    }

    return result;
  }
}

module.exports = new MedicacaoService();
