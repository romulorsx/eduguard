const turmasService = require('../services/turmas.service');
const { registrarLog, buscarNomeAluno, buscarNomeTurma, buscarNomeFuncionario } = require('../utils/logSistema');

class TurmasController {
  async listAll(req, res, next) {
    try {
      const { id_instituicao } = req.user;
      const turmas = await turmasService.listAll(id_instituicao);
      res.json(turmas);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const turma = await turmasService.getById(req.params.id);
      res.json(turma);
    } catch (err) {
      if (err.message === 'Turma não encontrada') return res.status(404).json({ erro: err.message });
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      req.body.id_instituicao = req.user.id_instituicao;
      const turma = await turmasService.create(req.body);
      
      let profDesc = '';
      if (req.body.id_funcionario_responsavel) {
        const nomeProf = await buscarNomeFuncionario(req.body.id_funcionario_responsavel);
        profDesc = ` e designou o professor ${nomeProf}`;
      }
      
      await registrarLog({
        tipo: 'TURMA', acao: 'Cadastro',
        descricao: `${req.user.nome || req.user.email} criou a turma ${turma.nome || turma.codigo_turma}${profDesc}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Turma', id_entidade: turma.id
      });
      res.status(201).json(turma);
    } catch (err) {
      if (err.message.includes('obrigatórios')) return res.status(400).json({ erro: err.message });
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const turma = await turmasService.update(req.params.id, req.body);
      
      let profDesc = '';
      if (req.body.id_funcionario_responsavel) {
        const nomeProf = await buscarNomeFuncionario(req.body.id_funcionario_responsavel);
        profDesc = ` para o professor ${nomeProf}`;
      }
      
      await registrarLog({
        tipo: 'TURMA', acao: 'Edição',
        descricao: `${req.user.nome || req.user.email} editou a turma ${turma.nome || turma.codigo_turma}${req.body.id_funcionario_responsavel ? ` alterando o professor${profDesc}` : ''}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Turma', id_entidade: parseInt(req.params.id)
      });
      res.json(turma);
    } catch (err) {
      next(err);
    }
  }

  async vincularAluno(req, res, next) {
    try {
      const { id } = req.params; // id_turma
      const { id_aluno } = req.body;
      await turmasService.vincularAluno(id_aluno, id);
      const nomeAluno = await buscarNomeAluno(id_aluno);
      const nomeTurma = await buscarNomeTurma(id);
      await registrarLog({
        tipo: 'TURMA', acao: 'Vínculo de Aluno',
        descricao: `${req.user.nome || req.user.email} vinculou a criança ${nomeAluno} à turma ${nomeTurma}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Turma', id_entidade: parseInt(id)
      });
      res.status(201).json({ mensagem: 'Aluno vinculado com sucesso' });
    } catch (err) {
      if (err.message.includes('Capacidade máxima')) return res.status(400).json({ erro: err.message });
      next(err);
    }
  }

  async desvincularAluno(req, res, next) {
    try {
      const { id, idAluno } = req.params;
      await turmasService.desvincularAluno(idAluno, id);
      const nomeAluno = await buscarNomeAluno(idAluno);
      const nomeTurma = await buscarNomeTurma(id);
      await registrarLog({
        tipo: 'TURMA', acao: 'Desvínculo de Aluno',
        descricao: `${req.user.nome || req.user.email} removeu a criança ${nomeAluno} da turma ${nomeTurma}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Turma', id_entidade: parseInt(id)
      });
      res.json({ mensagem: 'Aluno desvinculado' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new TurmasController();
