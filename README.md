# EduGuard — Sistema de Gestão Escolar Infantil

Sistema web desenvolvido para auxiliar escolas de educação infantil na gestão de alunos, responsáveis, funcionários, turmas, entrada e saída, rotina diária, medicação, comunicados, histórico e logs administrativos.

O projeto foi organizado com separação entre **frontend**, **backend** e **banco de dados**, utilizando uma API REST no backend e uma interface web em React no frontend.

---

## Arquitetura Geral

```text
Frontend (React + Vite) → Backend (Node.js + Express REST API) → PostgreSQL
```

O frontend é responsável pela interface do usuário.  
O backend concentra as regras de negócio, autenticação, permissões e rotas da API.  
O PostgreSQL é responsável pela persistência dos dados.

---

## Organização MVC, REST e Clean Code

O projeto foi estruturado buscando separar responsabilidades e facilitar manutenção.

No **frontend**, as telas em `pages/` funcionam como a camada de **View**, os componentes reutilizáveis ficam em `components/`, o estado global de autenticação fica em `context/`, e a comunicação com a API fica em `services/`.

No **backend**, a estrutura segue uma organização em camadas:

| Camada | Responsabilidade |
|---|---|
| `routes/` | Define os endpoints da API |
| `controllers/` | Recebe requisições e retorna respostas HTTP |
| `services/` | Concentra regras de negócio |
| `repositories/` | Executa queries SQL no PostgreSQL |
| `middleware/` | Cuida de autenticação, autorização e validações intermediárias |
| `config/` | Configura conexão com banco e outras ferramentas |
| `utils/` | Funções auxiliares reutilizáveis |

Fluxo principal do backend:

```text
Route → Controller → Service → Repository → PostgreSQL
```

Essa separação evita misturar interface, regra de negócio e acesso ao banco no mesmo arquivo, deixando o projeto mais limpo, organizado e fácil de evoluir.

---

## Estrutura de Pastas

```text
EduGuard/
├── frontend/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── Button.jsx
│       │   ├── DataTable.jsx
│       │   ├── FormInput.jsx
│       │   ├── Layout.jsx
│       │   ├── Modal.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── RoleGuard.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       │
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Dashboard.jsx
│       │   ├── Alunos.jsx
│       │   ├── Responsaveis.jsx
│       │   ├── Funcionarios.jsx
│       │   ├── Turmas.jsx
│       │   ├── Ponto.jsx
│       │   ├── Rotina.jsx
│       │   ├── Medicacao.jsx
│       │   ├── Avisos.jsx
│       │   ├── Historico.jsx
│       │   ├── Logs.jsx
│       │   └── Perfil.jsx
│       │
│       ├── services/
│       │   └── api.js
│       │
│       ├── constants/
│       │   └── theme.js
│       │
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── multer.js
│   │
│   ├── controllers/
│   ├── middleware/
│   │   ├── auth.js
│   │   └── roles.js
│   │
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── utils/
│   │   └── notification.js
│   │
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── .gitignore
└── README.md
```

---

## Tecnologias Utilizadas

### Frontend

- React 18
- Vite
- React Router DOM
- Lucide React
- CSS puro com variáveis globais
- Design system próprio

### Backend

- Node.js
- Express
- PostgreSQL com `pg`
- JWT para autenticação
- bcrypt para hash de senhas
- CORS
- multer

### Banco de Dados

- PostgreSQL
- Scripts SQL em `database/schema.sql` e `database/seed.sql`

---

## Funcionalidades Principais

- Login com autenticação JWT
- Controle de acesso por cargo/perfil
- Dashboard com estatísticas
- Gestão de alunos
- Gestão de responsáveis/famílias
- Gestão de funcionários/equipe
- Gestão de turmas
- Registro de entrada e saída dos alunos
- Registro de rotina diária
- Controle de medicação
- Publicação de comunicados
- Histórico de atividades
- Logs de auditoria
- Perfil do usuário

---

## Como Rodar o Projeto

### Pré-requisitos

Antes de rodar o projeto, instale:

- Node.js
- npm
- PostgreSQL
- VS Code ou outro editor

Para verificar se o Node e o npm estão instalados:

```bash
node -v
npm -v
```

---

## 1. Configurar o Banco de Dados

Entre na pasta principal do projeto:

```bash
cd caminho/para/EduGuard
```

Crie o banco no PostgreSQL:

```bash
createdb eduguard
```

Execute o schema:

```bash
psql -U postgres -d eduguard -f database/schema.sql
```

Execute o seed com os dados de teste:

```bash
psql -U postgres -d eduguard -f database/seed.sql
```

### Observação para Windows

Caso `psql` ou `createdb` não sejam reconhecidos no CMD, use o caminho completo do PostgreSQL.

Exemplo:

```cmd
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d eduguard -f database/schema.sql
```

E para rodar o seed:

```cmd
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d eduguard -f database/seed.sql
```

---

## 2. Configurar e Rodar o Backend

Entre na pasta do backend:

```bash
cd backend
```

Crie o arquivo `.env` a partir do exemplo.

### Windows

```cmd
copy .env.example .env
```

### Linux/Mac

```bash
cp .env.example .env
```

Abra o arquivo `.env` e confira as configurações:

```env
DATABASE_URL=postgresql://postgres:SUA_SENHA_AQUI@localhost:5432/eduguard
JWT_SECRET=EduGuard_jwt_super_secreto_2024
JWT_EXPIRES_IN=8h
PORT=3000
```

Troque `SUA_SENHA_AQUI` pela senha do seu PostgreSQL.

Instale as dependências:

```bash
npm install
```

Inicie o backend:

```bash
npm run dev
```

Se tudo estiver correto, o backend vai rodar em:

```text
http://localhost:3000
```

Você também pode testar o endpoint de saúde da API:

```text
http://localhost:3000/api/health
```

---

## 3. Configurar e Rodar o Frontend

Abra outro terminal e entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o frontend:

```bash
npm run dev
```

O frontend será iniciado em:

```text
http://localhost:5173
```

Acesse no navegador:

```text
http://localhost:5173
```

---

## Logins de Teste

| Perfil | E-mail | Senha |
|---|---|---|
| Diretora | `Romulo@diretor.com` | `12345678` |
| Porteiro | `carlos@escola.com` | `12345678` |

---

## Telas do Sistema

1. **Login** — autenticação com e-mail e senha.
2. **Dashboard** — painel inicial com estatísticas e acesso rápido.
3. **Alunos** — cadastro, edição, consulta e vínculo familiar.
4. **Famílias / Responsáveis** — gestão dos responsáveis dos alunos.
5. **Equipe / Funcionários** — gestão dos funcionários da escola.
6. **Turmas** — criação e gestão de turmas.
7. **Check-in / Ponto** — registro de entrada e saída dos alunos.
8. **Rotina Diária** — registro de alimentação, higiene e sono.
9. **Medicação** — agendamento e administração de medicamentos.
10. **Comunicados** — publicação de avisos para famílias.
11. **Histórico** — timeline de atividades do aluno por período.
12. **Logs** — auditoria de ações do sistema.
13. **Perfil** — visualização e edição dos dados do usuário.

---

## Endpoints Principais

### Autenticação

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/login` | Login do usuário |
| GET | `/api/auth/me` | Dados do usuário autenticado |
| POST | `/api/auth/logout` | Logout |

### Usuários / Funcionários

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/funcionarios` | Lista funcionários |
| POST | `/api/funcionarios` | Cadastra funcionário |
| PUT | `/api/funcionarios/:id` | Atualiza funcionário |
| PATCH | `/api/funcionarios/:id/status` | Ativa ou inativa funcionário |

### Alunos

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/alunos` | Lista alunos |
| POST | `/api/alunos` | Cadastra aluno |
| PUT | `/api/alunos/:id` | Atualiza aluno |
| GET | `/api/alunos/:id` | Consulta aluno por ID |

### Responsáveis

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/responsaveis` | Lista responsáveis |
| POST | `/api/responsaveis` | Cadastra responsável |
| PUT | `/api/responsaveis/:id` | Atualiza responsável |

### Turmas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/turmas` | Lista turmas |
| POST | `/api/turmas` | Cria turma |
| PUT | `/api/turmas/:id` | Atualiza turma |

### Ponto

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/ponto` | Lista registros de ponto |
| POST | `/api/ponto` | Registra entrada ou saída |

### Rotina

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/rotina` | Consulta rotina |
| POST | `/api/rotina` | Registra rotina diária |

### Medicação

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/medicacao` | Lista medicações |
| POST | `/api/medicacao` | Agenda medicação |

### Comunicados

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/comunicacao/avisos` | Lista comunicados |
| POST | `/api/comunicacao/avisos` | Publica comunicado |

### Logs

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/logs` | Lista logs do sistema |

---

## Como Funciona o Fluxo do Sistema

### Login

```text
1. O usuário digita e-mail e senha no frontend.
2. O frontend envia os dados para o backend pela rota /api/auth/login.
3. O backend consulta o PostgreSQL.
4. O backend valida a senha com bcrypt.
5. Se estiver correto, gera um token JWT.
6. O frontend armazena o token.
7. O usuário acessa as telas protegidas.
```

### Registro de Ponto

```text
1. O usuário registra entrada ou saída de um aluno.
2. O frontend envia a requisição para /api/ponto.
3. O backend valida autenticação e permissão.
4. O service aplica a regra de negócio.
5. O repository grava o registro no PostgreSQL.
6. O frontend mostra a confirmação.
```

---

## Problemas Comuns

| Problema | Solução |
|---|---|
| Erro de conexão com banco | Verifique se o PostgreSQL está rodando e se o `.env` está correto |
| `psql` não é reconhecido | Use o caminho completo do PostgreSQL ou configure o PATH |
| Porta 3000 em uso | Altere `PORT` no `.env` |
| Porta 5173 em uso | Use a porta indicada pelo Vite no terminal |
| Login não funciona | Verifique se `database/seed.sql` ou `backend/seed.js` foi executado |
| Erro de CORS | Confirme se o frontend está em `http://localhost:5173` |
| Frontend abre, mas não carrega dados | Confirme se o backend está rodando em `http://localhost:3000` |

---

## Entrega e GitHub

Antes de entregar ou subir o projeto no GitHub, confira se o `.gitignore` contém:

```gitignore
node_modules/
dist/
.env
uploads/
*.log
```

Não envie:

```text
node_modules/
dist/
.env
```

Esses arquivos/pastas devem ficar apenas no ambiente local.

O arquivo correto para orientar configuração é:

```text
backend/.env.example
```

---

## Status do Projeto

Projeto funcional para execução local, com frontend em React, backend em Node.js/Express, banco PostgreSQL, autenticação JWT, controle de permissões por perfil e organização em camadas REST.

---

## Licença

Projeto acadêmico desenvolvido para o curso de Análise e Desenvolvimento de Sistemas.
### Autentica��o Multifator (MFA)
- A autentica��o multifator (MFA) � considerada uma evolu��o futura do sistema. O stub de rota /api/auth/verify-mfa pode existir, mas n�o est� atualmente implementado no fluxo principal.
