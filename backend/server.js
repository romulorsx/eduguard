require('dotenv').config();
const express = require('express');
const cors = require('cors');

// ── Importação de Rotas ──
const authRoutes = require('./routes/auth.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const alunosRoutes = require('./routes/alunos.routes');
const turmasRoutes = require('./routes/turmas.routes');
const pontoRoutes = require('./routes/ponto.routes');
const medicacaoRoutes = require('./routes/medicacao.routes');
const rotinaRoutes = require('./routes/rotina.routes');
const comunicacaoRoutes = require('./routes/comunicacao.routes');
const logsRoutes = require('./routes/logs.routes');
const responsavelRoutes = require('./routes/responsavel.routes');
const portalRoutes = require('./routes/portal.routes');

// ── Configuração do Express ──
const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// ── Montagem de Rotas (REST API) ──
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/alunos', alunosRoutes);
app.use('/api/turmas', turmasRoutes);
app.use('/api/ponto', pontoRoutes);
app.use('/api/medicacao', medicacaoRoutes);
app.use('/api/rotina', rotinaRoutes);
app.use('/api/comunicacao', comunicacaoRoutes);
app.use('/api/logs', logsRoutes);
app.use('/api/responsaveis', responsavelRoutes);
app.use('/api/portal', portalRoutes);

// ── Health Check ──
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Error Handler Global ──
app.use((err, req, res, next) => {
  console.error(`[ERRO] ${req.method} ${req.url}:`, err.message);
  res.status(err.status || 500).json({
    erro: err.message || 'Ocorreu um erro interno no servidor',
  });
});

// ── Inicialização ──
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 EduGuard Backend rodando em http://localhost:${PORT}`);
});
