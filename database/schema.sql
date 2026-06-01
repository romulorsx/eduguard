DROP TABLE IF EXISTS RespostaComunicado CASCADE;
DROP TABLE IF EXISTS LogSistema CASCADE;
DROP TABLE IF EXISTS EntradaSaida CASCADE;
DROP TABLE IF EXISTS ResponsavelAluno CASCADE;
DROP TABLE IF EXISTS AvisoResponsavel CASCADE;
DROP TABLE IF EXISTS Aviso CASCADE;
DROP TABLE IF EXISTS RotinaChecklist CASCADE;
DROP TABLE IF EXISTS Checklist CASCADE;
DROP TABLE IF EXISTS AdministracaoMedicacao CASCADE;
DROP TABLE IF EXISTS Medicacao CASCADE;
DROP TABLE IF EXISTS Responsavel CASCADE;
DROP TABLE IF EXISTS Enturmacao CASCADE;
DROP TABLE IF EXISTS Aluno CASCADE;
DROP TABLE IF EXISTS Turma CASCADE;
DROP TABLE IF EXISTS Funcionario CASCADE;
DROP TABLE IF EXISTS FuncaoFuncionario CASCADE;
DROP TABLE IF EXISTS Instituicao CASCADE;
DROP TABLE IF EXISTS Notificacao CASCADE;

-- Tabelas principais

CREATE TABLE Instituicao (
    IdInstituicao INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    Descricao VARCHAR(255) NOT NULL,
    Ativo BOOLEAN DEFAULT TRUE,
    DataIni DATE,
    DataFim DATE,
    DataCriacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE FuncaoFuncionario (
    IdFuncao INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    DescricaoFuncao VARCHAR(50) NOT NULL
);

CREATE TABLE Funcionario (
    IdFuncionario INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MatriculaFuncionario VARCHAR(50) NOT NULL UNIQUE,
    Nome VARCHAR(255) NOT NULL,
    CPF VARCHAR(14) NOT NULL UNIQUE,
    DataNascimento DATE,
    DataAdmissao DATE,
    IdFuncao INT,
    IdInstituicao INT,
    Ativo BOOLEAN DEFAULT TRUE,
    Email VARCHAR(100) UNIQUE,
    Senha VARCHAR(255),
    Foto TEXT,
    CONSTRAINT FK_Funcionario_Funcao
        FOREIGN KEY (IdFuncao)
        REFERENCES FuncaoFuncionario (IdFuncao),
    CONSTRAINT FK_Funcionario_Instituicao
        FOREIGN KEY (IdInstituicao)
        REFERENCES Instituicao (IdInstituicao)
);

CREATE TABLE Turma (
    IdTurma INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    CapacidadeMaxima INT,
    CodigoTurma VARCHAR(50) UNIQUE,
    HoraIni TIME,
    HoraFim TIME,
    DataIni DATE,
    DataFim DATE,
    IdInstituicao INT,
    IdFuncionario INT,
    CONSTRAINT FK_Turma_Instituicao
        FOREIGN KEY (IdInstituicao)
        REFERENCES Instituicao (IdInstituicao),
    CONSTRAINT FK_Turma_Funcionario
        FOREIGN KEY (IdFuncionario)
        REFERENCES Funcionario (IdFuncionario)
);

CREATE TABLE Aluno (
    IdAluno INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    Foto TEXT,
    Nome VARCHAR(255) NOT NULL,
    DataNascimento DATE,
    Matricula VARCHAR(50) UNIQUE,
    Ativo BOOLEAN DEFAULT TRUE,
    DataCriacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Enturmacao (
    IdAluno INT NOT NULL,
    IdTurma INT NOT NULL,
    DtMatricula DATE,
    PRIMARY KEY (IdAluno, IdTurma),
    CONSTRAINT FK_Enturmacao_Aluno
        FOREIGN KEY (IdAluno)
        REFERENCES Aluno (IdAluno),
    CONSTRAINT FK_Enturmacao_Turma
        FOREIGN KEY (IdTurma)
        REFERENCES Turma (IdTurma)
);

CREATE TABLE Responsavel (
    IdResponsavel INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL,
    CPF VARCHAR(14) UNIQUE,
    Foto TEXT,
    Celular VARCHAR(20) UNIQUE,
    DescricaoTipo VARCHAR(50),
    Ativo BOOLEAN DEFAULT TRUE,
    DataCadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Email VARCHAR(255) UNIQUE,
    Senha VARCHAR(255),
    Master BOOLEAN DEFAULT FALSE
);

CREATE TABLE Medicacao (
    IdMedicacao INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    IdResponsavel INT,
    IdAluno INT,
    Nome VARCHAR(255) NOT NULL,
    DescFrequencia VARCHAR(50),
    Dosagem VARCHAR(50),
    Receita TEXT,
    DataIni DATE,
    DataFim DATE,
    Diario BOOLEAN DEFAULT FALSE,
    Semanal BOOLEAN DEFAULT FALSE,
    CONSTRAINT FK_Medicacao_Responsavel
        FOREIGN KEY (IdResponsavel)
        REFERENCES Responsavel (IdResponsavel),
    CONSTRAINT FK_Medicacao_Aluno
        FOREIGN KEY (IdAluno)
        REFERENCES Aluno (IdAluno)
);

CREATE TABLE AdministracaoMedicacao (
    IdAdministracaoMedicacao INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    IdMedicacao INT,
    IdFuncionario INT,
    Data DATE,
    Hora TIME,
    HoraInfo TIME,
    Status VARCHAR(50) DEFAULT 'Administrada',
    Observacao TEXT,
    DataHoraSysDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT FK_AdministracaoMedicacao_Medicacao
        FOREIGN KEY (IdMedicacao)
        REFERENCES Medicacao (IdMedicacao),
    CONSTRAINT FK_AdministracaoMedicacao_Funcionario
        FOREIGN KEY (IdFuncionario)
        REFERENCES Funcionario (IdFuncionario)
);

CREATE TABLE Checklist (
    IdChecklist INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    Descricao VARCHAR(50) NOT NULL,
    Ativo BOOLEAN DEFAULT TRUE
);

CREATE TABLE RotinaChecklist (
    IdRotinaChecklist INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    IdChecklist INT,
    IdAluno INT,
    IdFuncionario INT,
    DataHoraSys TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    RotinaFeita BOOLEAN,
    ObsDeNao VARCHAR(255),
    CONSTRAINT FK_RotinaChecklist_Checklist
        FOREIGN KEY (IdChecklist)
        REFERENCES Checklist (IdChecklist),
    CONSTRAINT FK_RotinaChecklist_Aluno
        FOREIGN KEY (IdAluno)
        REFERENCES Aluno (IdAluno),
    CONSTRAINT FK_RotinaChecklist_Funcionario
        FOREIGN KEY (IdFuncionario)
        REFERENCES Funcionario (IdFuncionario)
);

CREATE TABLE Aviso (
    IdAviso INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    IdTurma INT NULL,
    IdResponsavel INT NULL,
    IdAluno INT NULL,
    DataEntrada TIMESTAMP,
    DataSaida TIMESTAMP,
    Titulo VARCHAR(100),
    Descricao VARCHAR(500),
    DataCadastro DATE DEFAULT CURRENT_DATE,
    CONSTRAINT FK_Aviso_Turma
        FOREIGN KEY (IdTurma)
        REFERENCES Turma (IdTurma),
    CONSTRAINT FK_Aviso_Responsavel
        FOREIGN KEY (IdResponsavel)
        REFERENCES Responsavel (IdResponsavel),
    CONSTRAINT FK_Aviso_Aluno
        FOREIGN KEY (IdAluno)
        REFERENCES Aluno (IdAluno)
);

CREATE TABLE AvisoResponsavel (
    IdAviso INT NOT NULL,
    IdResponsavel INT NOT NULL,
    PRIMARY KEY (IdAviso, IdResponsavel),
    CONSTRAINT FK_AvisoResp_Aviso FOREIGN KEY (IdAviso) REFERENCES Aviso(IdAviso),
    CONSTRAINT FK_AvisoResp_Resp FOREIGN KEY (IdResponsavel) REFERENCES Responsavel(IdResponsavel)
);

CREATE TABLE RespostaComunicado (
    IdResposta INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    IdComunicado INT NOT NULL,
    IdResponsavel INT NOT NULL,
    Mensagem TEXT NOT NULL,
    DataHora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT FK_RespostaComunicado_Aviso
        FOREIGN KEY (IdComunicado)
        REFERENCES Aviso (IdAviso)
        ON DELETE CASCADE,
    CONSTRAINT FK_RespostaComunicado_Responsavel
        FOREIGN KEY (IdResponsavel)
        REFERENCES Responsavel (IdResponsavel)
        ON DELETE CASCADE
);

CREATE TABLE ResponsavelAluno (
    IdResponsavel INT,
    IdAluno INT,
    PRIMARY KEY (IdResponsavel, IdAluno),
    CONSTRAINT FK_ResponsavelAluno_Responsavel
        FOREIGN KEY (IdResponsavel)
        REFERENCES Responsavel (IdResponsavel),
    CONSTRAINT FK_ResponsavelAluno_Aluno
        FOREIGN KEY (IdAluno)
        REFERENCES Aluno (IdAluno)
);

CREATE TABLE EntradaSaida (
    IdEntradaSaida INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    IdFuncionario INT,
    IdAluno INT,
    IdResponsavel INT,
    Descricao VARCHAR(50),
    DataHoraSys TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT FK_EntradaSaida_Funcionario
        FOREIGN KEY (IdFuncionario)
        REFERENCES Funcionario (IdFuncionario),
    CONSTRAINT FK_EntradaSaida_Aluno
        FOREIGN KEY (IdAluno)
        REFERENCES Aluno (IdAluno),
    CONSTRAINT FK_EntradaSaida_Responsavel
        FOREIGN KEY (IdResponsavel)
        REFERENCES Responsavel (IdResponsavel)
);

COMMENT ON COLUMN EntradaSaida.Descricao IS
'Este campo terá uma lógica no backend que registra se é entrada ou saída, tendo como parâmetro o primeiro registro do dia como entrada.';

CREATE TABLE Notificacao (
    IdNotificacao INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    IdResponsavel INT,
    Titulo VARCHAR(100),
    Descricao VARCHAR(255),
    Visualizado BOOLEAN DEFAULT FALSE,
    DataCriacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (IdResponsavel) REFERENCES Responsavel(IdResponsavel)
);

CREATE TABLE LogSistema (
    IdLog INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    Tipo VARCHAR(50) NOT NULL,
    Acao VARCHAR(100) NOT NULL,
    Descricao TEXT,
    IdFuncionario INT,
    IdInstituicao INT,
    Entidade VARCHAR(50),
    IdEntidade INT,
    DataHora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT FK_LogSistema_Funcionario
        FOREIGN KEY (IdFuncionario)
        REFERENCES Funcionario (IdFuncionario),
    CONSTRAINT FK_LogSistema_Instituicao
        FOREIGN KEY (IdInstituicao)
        REFERENCES Instituicao (IdInstituicao)
);
