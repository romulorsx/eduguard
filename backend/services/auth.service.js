const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const usuariosRepo = require('../repositories/usuarios.repository');
const db = require('../config/database');

class AuthService {
  async login(email, senha) {
    let user = await usuariosRepo.findByEmail(email);

    if (!user) {
      user = await usuariosRepo.findByCpf(email);
    }

    if (!user) {
      throw new Error('Credenciais inválidas');
    }

    if (!user.ativo) {
      throw new Error('Usuário inativo');
    }

    // Support both bcrypt hashed and plain text passwords (migration)
    let senhaValida = false;
    if (user.senha_hash && user.senha_hash.startsWith('$2')) {
      senhaValida = await bcrypt.compare(senha, user.senha_hash);
    } else {
      senhaValida = (senha === user.senha_hash);
    }

    if (!senhaValida) {
      throw new Error('Credenciais inválidas');
    }

    const payload = {
      id: user.id,
      nome: user.nome,
      email: user.email,
      tipo_usuario: user.tipo,
      id_instituicao: user.id_instituicao || null,
      funcao_nome: user.funcao || null
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

    return {
      token,
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        tipo_usuario: user.tipo,
        funcao: user.funcao,
        foto_url: user.foto_url
      }
    };
  }

  async updateProfile(userId, tipo, data) {
    if (tipo === 'funcionario') {
      const query = `
        UPDATE Funcionario SET
          Nome = COALESCE($1, Nome),
          Email = COALESCE($2, Email)
        WHERE IdFuncionario = $3
        RETURNING IdFuncionario as id, Nome as nome, Email as email, Foto as foto_url
      `;
      const { rows } = await db.query(query, [data.nome, data.email, userId]);
      return rows[0];
    } else {
      const query = `
        UPDATE Responsavel SET
          Nome = COALESCE($1, Nome),
          Email = COALESCE($2, Email),
          Celular = COALESCE($3, Celular)
        WHERE IdResponsavel = $4
        RETURNING IdResponsavel as id, Nome as nome, Email as email, Foto as foto_url
      `;
      const { rows } = await db.query(query, [data.nome, data.email, data.telefone, userId]);
      return rows[0];
    }
  }
}

module.exports = new AuthService();
