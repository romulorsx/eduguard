/**
 * Verifica se o usuário tem uma das funções permitidas (RBAC)
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ erro: 'Usuário não autenticado' });
    }

    // Normalize accents for comparison (e.g. 'Secretário' matches 'secretario')
    const normalize = (str) => (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    
    if (!req.user.funcao_nome || !allowedRoles.some(r => normalize(r) === normalize(req.user.funcao_nome))) {
      return res.status(403).json({ erro: 'Acesso negado: perfil sem permissão para esta ação' });
    }

    next();
  };
}

/**
 * Verifica o tipo de usuário ('funcionario' ou 'responsavel')
 */
function authorizeType(...allowedTypes) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ erro: 'Usuário não autenticado' });
    }

    if (!allowedTypes.includes(req.user.tipo_usuario)) {
      return res.status(403).json({ erro: 'Acesso negado para este tipo de usuário' });
    }

    next();
  };
}

module.exports = {
  authorize,
  authorizeType,
};
