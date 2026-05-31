const db = require('../config/database');

/**
 * Registra um log de ação no sistema.
 * Não lança exceção — erros são silenciados no console para não quebrar a ação principal.
 *
 * @param {Object} params
 * @param {string} params.tipo - Categoria: ALUNO, RESPONSAVEL, FUNCIONARIO, TURMA, PONTO, ROTINA, MEDICACAO, AVISO, AUTH, PERFIL
 * @param {string} params.acao - Ação realizada: Cadastro, Edição, Vínculo, Desvínculo, Entrada, Saída, etc.
 * @param {string} params.descricao - Descrição legível da ação
 * @param {number|null} params.id_funcionario - ID do funcionário que executou
 * @param {number|null} params.id_instituicao - ID da instituição
 * @param {string|null} params.entidade - Nome da entidade afetada (Aluno, Responsável, etc.)
 * @param {number|null} params.id_entidade - ID da entidade afetada
 */
async function registrarLog({ tipo, acao, descricao, id_funcionario, id_instituicao, entidade, id_entidade }) {
  try {
    const query = `
      INSERT INTO LogSistema (Tipo, Acao, Descricao, IdFuncionario, IdInstituicao, Entidade, IdEntidade, DataHora)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
    `;
    await db.query(query, [
      tipo || 'SISTEMA',
      acao || 'Ação',
      descricao || '',
      id_funcionario || null,
      id_instituicao || null,
      entidade || null,
      id_entidade || null
    ]);
  } catch (err) {
    console.error('[LOG] Erro ao registrar log:', err.message);
  }
}

async function buscarNomeAluno(id) {
  try {
    const { rows } = await db.query('SELECT Nome FROM Aluno WHERE IdAluno = $1', [id]);
    return rows.length ? rows[0].nome : `criança não encontrada`;
  } catch { return `criança não encontrada`; }
}

async function buscarNomeResponsavel(id) {
  try {
    const { rows } = await db.query('SELECT Nome, DescricaoTipo as parentesco FROM Responsavel WHERE IdResponsavel = $1', [id]);
    return rows.length ? `${rows[0].nome}${rows[0].parentesco ? ` (${rows[0].parentesco})` : ''}` : `pessoa responsável não encontrada`;
  } catch { return `pessoa responsável não encontrada`; }
}

async function buscarNomeFuncionario(id) {
  try {
    const { rows } = await db.query('SELECT Nome FROM Funcionario WHERE IdFuncionario = $1', [id]);
    return rows.length ? rows[0].nome : `integrante da equipe não encontrado`;
  } catch { return `integrante da equipe não encontrado`; }
}

async function buscarNomeTurma(id) {
  try {
    const { rows } = await db.query('SELECT CodigoTurma as nome FROM Turma WHERE IdTurma = $1', [id]);
    return rows.length ? rows[0].nome : `turma não encontrada`;
  } catch { return `turma não encontrada`; }
}

async function buscarNomeMedicacao(id) {
  try {
    const { rows } = await db.query('SELECT Nome FROM Medicacao WHERE IdMedicacao = $1', [id]);
    return rows.length ? rows[0].nome : `medicação não encontrada`;
  } catch { return `medicação não encontrada`; }
}

module.exports = { 
  registrarLog, 
  buscarNomeAluno, 
  buscarNomeResponsavel, 
  buscarNomeFuncionario, 
  buscarNomeTurma, 
  buscarNomeMedicacao 
};
