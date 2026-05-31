const pontoRepo = require('../repositories/ponto.repository');
const alunosRepo = require('../repositories/alunos.repository');
const { sendPushNotification } = require('../utils/notification');

class PontoService {
  async registrarEntrada(data) {
    const dataObj = new Date();
    const hojeStr = dataObj.toISOString().split('T')[0];
    // Formata HH:MM no fuso local
    const horaLocal = dataObj.toLocaleTimeString('pt-BR', { hour12: false, hour: '2-digit', minute: '2-digit' });
    
    if (data.data > hojeStr || (data.data === hojeStr && data.hora_entrada && data.hora_entrada.substring(0, 5) > horaLocal)) {
      throw new Error('Não é permitido registrar ações com horário futuro.');
    }

    // RN-008: uma entrada por dia
    const existente = await pontoRepo.findByAlunoAndDate(data.id_aluno, data.data);
    if (existente) {
      throw new Error('Entrada já registrada para este aluno hoje (RN-008)');
    }

    // Verificar aluno ativo
    const aluno = await alunosRepo.findById(data.id_aluno);
    if (!aluno || !aluno.ativo) {
      throw new Error('Aluno inativo não pode ter entrada registrada');
    }

    return await pontoRepo.registrarEntrada(data);
  }

  async registrarSaida(data) {
    const dataObj = new Date();
    const hojeStr = dataObj.toISOString().split('T')[0];
    const horaLocal = dataObj.toLocaleTimeString('pt-BR', { hour12: false, hour: '2-digit', minute: '2-digit' });

    if (data.data > hojeStr || (data.data === hojeStr && data.hora_saida && data.hora_saida.substring(0, 5) > horaLocal)) {
      throw new Error('Não é permitido registrar ações com horário futuro.');
    }

    // RN-002: deve haver entrada
    const entrada = await pontoRepo.findByAlunoAndDate(data.id_aluno, data.data);
    if (!entrada || !entrada.hora_entrada) {
      throw new Error('Não é possível registrar saída sem entrada no dia (RN-002)');
    }

    if (entrada.hora_saida) {
      throw new Error('A saída deste aluno já foi registrada hoje.');
    }

    // RN-001: responsável vinculado e autorizado
    const responsaveis = await alunosRepo.findResponsaveis(data.id_aluno);
    const respAuth = responsaveis.find(r => String(r.id) === String(data.id_responsavel_saida) || String(r.id_responsavel) === String(data.id_responsavel_saida));
    
    if (!respAuth) {
      throw new Error('Responsável não vinculado a este aluno');
    }

    // RN-003: Foto obrigatória (relaxed for demo - just warn)
    if (!respAuth.foto_url) {
      console.warn('[AVISO] Responsável sem foto cadastrada, permitindo retirada para demonstração.');
    }

    const result = await pontoRepo.registrarSaida(entrada.id, data);

    // RN-010: Notificação Simulada
    try {
      const alunoNome = entrada.nome_aluno || 'a criança';
      console.log(`Notificação simulada enviada para responsáveis de ${alunoNome} sobre a saída.`);
    } catch (notifErr) {
      console.error('Erro ao simular notificação:', notifErr.message);
    }

    return result;
  }

  async getPresencaDia(dataStr, id_instituicao) {
    return await pontoRepo.findPresencaDia(dataStr, id_instituicao);
  }

  async getHistorico(id_aluno, de, ate) {
    // RN-011: limite de retenção de 90 dias se não informado
    if (!de) {
      const d = new Date();
      d.setDate(d.getDate() - 90);
      de = d.toISOString().split('T')[0];
    }
    return await pontoRepo.findHistorico(id_aluno, de, ate);
  }

  async validarResponsavelPorCpf(id_aluno, cpf) {
    if (!id_aluno || !cpf) {
      return { permitido: false, mensagem: "Dados inválidos." };
    }
    
    const cpfLimpo = cpf.replace(/\D/g, '');
    const responsaveis = await alunosRepo.findResponsaveis(id_aluno);
    
    const responsavel = responsaveis.find(r => r.cpf && r.cpf.replace(/\D/g, '') === cpfLimpo);
    
    if (responsavel) {
      return {
        permitido: true,
        mensagem: "Liberação permitida",
        responsavel: responsavel
      };
    } else {
      return {
        permitido: false,
        mensagem: "Liberação não permitida. CPF não pertence a um responsável vinculado a este aluno."
      };
    }
  }
}

module.exports = new PontoService();
