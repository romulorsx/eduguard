const comunicacaoService = require('../services/comunicacao.service');
const { registrarLog } = require('../utils/logSistema');

class ComunicacaoController {
  async listAll(req, res, next) {
    try {
      const result = await comunicacaoService.listAll(req.user.id_instituicao);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const result = await comunicacaoService.getById(req.params.id);
      res.json(result);
    } catch (err) {
      if (err.message === 'Aviso não encontrado') return res.status(404).json({ erro: err.message });
      next(err);
    }
  }

  async publicar(req, res, next) {
    try {
      req.body.id_instituicao = req.user.id_instituicao;
      req.body.id_funcionario = req.user.id;
      const result = await comunicacaoService.publicar(req.body);
      let destDesc = '';
      const { buscarNomeTurma, buscarNomeResponsavel, buscarNomeAluno } = require('../utils/logSistema');
      
      if (req.body.tipo_destino === 'TODAS_TURMAS') {
        destDesc = ' para todas as turmas';
      } else if (req.body.tipo_destino === 'RESPONSAVEIS_ESPECIFICOS') {
        const nomesResps = [];
        if (req.body.responsaveis && Array.isArray(req.body.responsaveis)) {
          for (const respId of req.body.responsaveis) {
            nomesResps.push(await buscarNomeResponsavel(respId));
          }
        }
        
        let nomesRespsStr = 'responsáveis específicos';
        if (nomesResps.length === 1) {
          nomesRespsStr = nomesResps[0];
        } else if (nomesResps.length > 1) {
          const ult = nomesResps.pop();
          nomesRespsStr = `${nomesResps.join(', ')} e ${ult}`;
        }
        
        let nomeAlunoStr = '';
        if (req.body.id_aluno) {
          const nomeAluno = await buscarNomeAluno(req.body.id_aluno);
          const prefix = nomesResps.length === 0 ? 'pessoa responsável' : 'pessoas responsáveis';
          nomeAlunoStr = `, ${prefix} pela criança ${nomeAluno}`;
        }

        await registrarLog({
          tipo: 'AVISO', acao: 'Publicação',
          descricao: `${req.user.nome || req.user.email} convocou ${nomesRespsStr}${nomeAlunoStr} para o comunicado "${req.body.titulo || 'Sem título'}".`,
          id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
          entidade: 'Aviso', id_entidade: result.id
        });
        return res.status(201).json({ id: result.id, mensagem: 'Aviso publicado com sucesso' });
      } else if (req.body.id_turma) {
        const nomeTurma = await buscarNomeTurma(req.body.id_turma);
        destDesc = ` para a turma ${nomeTurma}`;
      } else if (req.body.id_responsavel) {
        const nomeResp = await buscarNomeResponsavel(req.body.id_responsavel);
        destDesc = ` para a pessoa responsável ${nomeResp}`;
      }

      await registrarLog({
        tipo: 'AVISO', acao: 'Publicação',
        descricao: `${req.user.nome || req.user.email} publicou o comunicado "${req.body.titulo || 'Sem título'}"${destDesc}.`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aviso', id_entidade: result.id
      });
      res.status(201).json({ id: result.id, mensagem: 'Aviso publicado com sucesso' });
    } catch (err) {
      return res.status(400).json({ erro: err.message });
    }
  }

  async update(req, res, next) {
    try {
      const result = await comunicacaoService.update(req.params.id, req.body);
      await registrarLog({
        tipo: 'AVISO', acao: 'Edição',
        descricao: `${req.user.nome || req.user.email} editou o comunicado "${req.body.titulo || 'Sem título'}".`,
        id_funcionario: req.user.id, id_instituicao: req.user.id_instituicao,
        entidade: 'Aviso', id_entidade: parseInt(req.params.id)
      });
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async responder(req, res, next) {
    try {
      const idAviso = req.params.id;
      const idResponsavel = req.user.id;
      const { mensagem } = req.body;
      const db = require('../config/database');

      if (!mensagem) {
        return res.status(400).json({ erro: 'Mensagem é obrigatória' });
      }

      const query = `
        INSERT INTO RespostaComunicado (IdComunicado, IdResponsavel, Mensagem)
        VALUES ($1, $2, $3)
        RETURNING IdResposta as id
      `;
      const { rows } = await db.query(query, [idAviso, idResponsavel, mensagem]);

      // fetch aviso title
      const avisoQuery = `SELECT Titulo FROM Aviso WHERE IdAviso = $1`;
      const avisoRes = await db.query(avisoQuery, [idAviso]);
      const avisoTitulo = avisoRes.rows[0]?.titulo || 'Sem título';

      await registrarLog({
        tipo: 'AVISO', acao: 'Resposta',
        descricao: `A pessoa responsável ${req.user.nome} respondeu ao comunicado "${avisoTitulo}".`,
        id_funcionario: null, id_instituicao: null,
        entidade: 'RespostaAviso', id_entidade: rows[0].id
      });

      res.status(201).json({ mensagem: 'Resposta enviada com sucesso', id: rows[0].id });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ComunicacaoController();
