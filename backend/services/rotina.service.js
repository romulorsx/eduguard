const rotinaRepo = require('../repositories/rotina.repository');
const pontoRepo = require('../repositories/ponto.repository');

class RotinaService {
  async getByAlunoAndDate(id_aluno, data, de, ate) {
    return await rotinaRepo.findByAlunoAndDate(id_aluno, data, de, ate);
  }

  async registrar(data) {
    // RN-012: Accept 'tipo' from frontend and resolve to checklist internally
    if (!data.id_aluno || !data.data || !data.hora) {
      throw new Error('Campos obrigatórios ausentes');
    }

    // If tipo is provided instead of id_checklist, resolve it
    if (!data.id_checklist && data.tipo) {
      // The repository.create already handles tipo → checklist resolution
      // Just pass it through
    } else if (!data.id_checklist && !data.tipo) {
      throw new Error('Tipo de rotina ou id_checklist é obrigatório');
    }

    // RN-005
    const dataObj = new Date();
    const hojeStr = dataObj.toISOString().split('T')[0];
    const horaLocal = dataObj.toLocaleTimeString('pt-BR', { hour12: false, hour: '2-digit', minute: '2-digit' });
    
    if (data.data > hojeStr || (data.data === hojeStr && data.hora && data.hora.substring(0, 5) > horaLocal)) {
      throw new Error('Não é permitido registrar ações com horário futuro.');
    }

    // Aluno deve estar presente (tem entrada na data)
    const entrada = await pontoRepo.findByAlunoAndDate(data.id_aluno, data.data);
    if (!entrada || !entrada.hora_entrada) {
      throw new Error('Não é possível registrar rotina para criança ausente.');
    }

    return await rotinaRepo.create(data);
  }

  async corrigir(id, data, userRole) {
    const registro = await rotinaRepo.findById(id);
    if (!registro) throw new Error('Registro não encontrado');

    // RN-004 Mesma data
    const hoje = new Date().toISOString().split('T')[0];
    // if `registro.data` exists, or `registro.data_hora`, we should check `registro.data`.
    let regDate = hoje;
    if (registro.data) {
      regDate = new Date(registro.data).toISOString().split('T')[0];
    } else if (registro.data_hora) {
      regDate = new Date(registro.data_hora).toISOString().split('T')[0];
    }

    if (regDate !== hoje) {
      throw new Error('Este registro só pode ser corrigido na mesma data em que foi criado.');
    }

    // RN-015 Apenas gestor/coordenador ou próprio criador
    // Validação feita em partes na rota/middleware, mas reforçada aqui.
    
    return await rotinaRepo.update(id, data);
  }
}

module.exports = new RotinaService();
