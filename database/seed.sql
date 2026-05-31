
-- Inserir Instituição
INSERT INTO Instituicao (Descricao, Ativo, DataIni, DataFim, DataCriacao)
VALUES
('Escola Ensino Fundamental EduGuard', TRUE, '2025-01-01', NULL, CURRENT_TIMESTAMP);

-- Inserir Funções
INSERT INTO FuncaoFuncionario (DescricaoFuncao)
VALUES
('Diretor'),
('Coordenador'),
('Professor'),
('Porteiro'),
('Secretário');

-- Inserir Funcionários (20 no total)
INSERT INTO Funcionario
(MatriculaFuncionario, Nome, CPF, DataNascimento, DataAdmissao, IdFuncao, IdInstituicao, Ativo, Email, Senha, Foto)
VALUES
('FUN2026001', 'Romulo Sousa', '12345678901', '1980-05-10', '2020-01-10', 1, 1, TRUE, 'Romulo@diretor.com', '12345678', NULL),
('FUN2026123', 'Yago Alves', '07733433175', '1992-10-21', '2024-01-10', 1, 1, TRUE, 'yago@diretor.com', '12345678', NULL),
('FUN2026002', 'Carlos Lima', '98765432100', '1985-08-20', '2021-03-15', 2, 1, TRUE, 'carlos@escola.com', '12345678', NULL),
('FUN2026003', 'Márcia Dias', '11122233344', '1990-11-05', '2022-02-01', 3, 1, TRUE, 'marcia@escola.com', '12345678', NULL),
('FUN2026004', 'Roberto Alves', '22233344455', '1988-04-12', '2022-02-01', 3, 1, TRUE, 'roberto@escola.com', '12345678', NULL),
('FUN2026005', 'Cláudia Mendes', '33344455566', '1992-09-25', '2023-01-20', 3, 1, TRUE, 'claudia@escola.com', '12345678', NULL),
('FUN2026006', 'Felipe Castro', '44455566677', '1987-07-18', '2023-01-20', 3, 1, TRUE, 'felipe@escola.com', '12345678', NULL),
('FUN2026007', 'Patrícia Ribeiro', '55566677788', '1995-12-30', '2024-02-05', 3, 1, TRUE, 'patricia@escola.com', '12345678', NULL),
('FUN2026008', 'João Souza', '66677788899', '1975-03-14', '2019-05-10', 4, 1, TRUE, 'joao@escola.com', '12345678', NULL),
('FUN2026009', 'Juliana Pinto', '77788899900', '1993-02-28', '2021-07-15', 5, 1, TRUE, 'juliana@escola.com', '12345678', NULL),
('FUN2026010', 'Thiago Rocha', '88899900011', '1989-10-10', '2024-02-05', 3, 1, TRUE, 'thiago@escola.com', '12345678', NULL),
('FUN2026011', 'Vera Santos', '75333617076', '1982-01-22', '2021-02-10', 3, 1, TRUE, 'vera@escola.com', '12345678', NULL),
('FUN2026012', 'Igor Carvalho', '91919645621', '1988-11-15', '2023-03-01', 3, 1, TRUE, 'igor@escola.com', '12345678', NULL),
('FUN2026013', 'Sônia Marques', '27784423178', '1979-05-30', '2020-04-12', 2, 1, TRUE, 'sonia@escola.com', '12345678', NULL),
('FUN2026014', 'Camila Nunes', '51326110507', '1991-08-08', '2022-07-20', 5, 1, TRUE, 'camila.func@escola.com', '12345678', NULL),
('FUN2026015', 'Renan Soares', '42839466249', '1984-09-17', '2019-10-05', 4, 1, TRUE, 'renan@escola.com', '12345678', NULL),
('FUN2026016', 'Marina Gomes', '82092412810', '1994-06-25', '2023-01-15', 3, 1, TRUE, 'marina@escola.com', '12345678', NULL),
('FUN2026017', 'Bruno Andrade', '47489825271', '1990-12-05', '2022-05-18', 3, 1, TRUE, 'bruno@escola.com', '12345678', NULL),
('FUN2026018', 'Fernanda Lima', '58175812534', '1986-04-03', '2021-08-22', 3, 1, TRUE, 'fernanda@escola.com', '12345678', NULL),
('FUN2026019', 'Ricardo Machado', '15888102705', '1983-02-14', '2020-11-10', 4, 1, TRUE, 'ricardo.func@escola.com', '12345678', NULL),
('FUN2026020', 'Beatriz Freitas', '89586489622', '1992-10-21', '2024-01-10', 5, 1, TRUE, 'beatriz@escola.com', '12345678', NULL);

-- Inserir Turmas
INSERT INTO Turma
(CapacidadeMaxima, CodigoTurma, HoraIni, HoraFim, DataIni, DataFim, IdInstituicao, IdFuncionario)
VALUES
(30, '1º Ano A', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 3),
(30, '1º Ano B', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 4),
(30, '2º Ano A', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 5),
(30, '2º Ano B', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 6),
(30, '3º Ano A', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 7),
(30, '3º Ano B', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 10),
(30, '4º Ano A', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 3),
(30, '4º Ano B', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 4),
(30, '5º Ano A', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 5),
(30, '5º Ano B', '07:00', '12:00', '2025-02-01', '2025-12-15', 1, 6);

-- Inserir Alunos
INSERT INTO Aluno (Foto, Nome, DataNascimento, Matricula, Ativo, DataCriacao) VALUES
(NULL, 'Heitor Andrade', '2020-04-28', 'EDG2026001', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Murilo Silva', '2020-05-08', 'EDG2026002', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Matheus Dias', '2020-08-25', 'EDG2026003', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Isadora Oliveira', '2020-05-05', 'EDG2026004', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Lívia Oliveira', '2020-08-14', 'EDG2026005', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Marina Fernandes', '2020-03-20', 'EDG2026006', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Lorena Rocha', '2020-07-07', 'EDG2026007', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Melissa Almeida', '2020-09-08', 'EDG2026008', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Antonella Nunes', '2020-10-16', 'EDG2026009', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Benício Marques', '2020-12-06', 'EDG2026010', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Theo Pereira', '2019-05-03', 'EDG2026011', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Pedro Martins', '2019-05-10', 'EDG2026012', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Gael Oliveira', '2019-03-18', 'EDG2026013', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Laura Martins', '2019-07-18', 'EDG2026014', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Benjamin Carvalho', '2019-06-14', 'EDG2026015', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Rafael Vieira', '2019-02-04', 'EDG2026016', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Manuela Santos', '2019-05-12', 'EDG2026017', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Elisa Soares', '2019-12-25', 'EDG2026018', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Beatriz Silva', '2019-11-10', 'EDG2026019', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Valentina Barbosa', '2019-11-25', 'EDG2026020', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Enzo Souza', '2018-07-22', 'EDG2026021', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Isis Andrade', '2018-01-06', 'EDG2026022', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Arthur Santos', '2018-10-09', 'EDG2026023', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Lucca Carvalho', '2018-05-07', 'EDG2026024', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Letícia Costa', '2018-06-16', 'EDG2026025', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Alice Nascimento', '2018-08-13', 'EDG2026026', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Noah Oliveira', '2018-02-14', 'EDG2026027', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Miguel Soares', '2018-03-05', 'EDG2026028', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Henrique Andrade', '2018-01-25', 'EDG2026029', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Heloísa Machado', '2018-01-07', 'EDG2026030', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Emanuelly Martins', '2017-12-27', 'EDG2026031', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Lorenzo Mendes', '2017-06-15', 'EDG2026032', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Bernardo Lima', '2017-12-28', 'EDG2026033', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Gabriel Carvalho', '2017-09-22', 'EDG2026034', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Helena Nascimento', '2017-01-10', 'EDG2026035', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Lara Nunes', '2017-04-02', 'EDG2026036', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Catarina Souza', '2017-10-05', 'EDG2026037', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Clara Mendes', '2017-02-27', 'EDG2026038', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Lucas Lopes', '2017-02-23', 'EDG2026039', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Levi Pereira', '2017-05-16', 'EDG2026040', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Maria Marques', '2016-07-23', 'EDG2026041', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Sophia Nascimento', '2016-01-20', 'EDG2026042', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Joaquim Barbosa', '2016-01-19', 'EDG2026043', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Luna Moreira', '2016-09-24', 'EDG2026044', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Cecília Marques', '2016-03-28', 'EDG2026045', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Isaac Vieira', '2016-02-18', 'EDG2026046', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Maitê Barbosa', '2016-07-08', 'EDG2026047', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Samuel Freitas', '2016-07-22', 'EDG2026048', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Nicolas Mendes', '2016-09-04', 'EDG2026049', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Davi Silva', '2016-05-14', 'EDG2026050', TRUE, CURRENT_TIMESTAMP),
(NULL, 'Naruto Uzumaki', '2016-10-10', 'EDG2026051', TRUE, CURRENT_TIMESTAMP);

-- Enturmação
INSERT INTO Enturmacao (IdAluno, IdTurma, DtMatricula) VALUES
(1, 1, '2025-02-01'),
(2, 1, '2025-02-01'),
(3, 1, '2025-02-01'),
(4, 1, '2025-02-01'),
(5, 1, '2025-02-01'),
(6, 2, '2025-02-01'),
(7, 2, '2025-02-01'),
(8, 2, '2025-02-01'),
(9, 2, '2025-02-01'),
(10, 2, '2025-02-01'),
(11, 3, '2025-02-01'),
(12, 3, '2025-02-01'),
(13, 3, '2025-02-01'),
(14, 3, '2025-02-01'),
(15, 3, '2025-02-01'),
(16, 4, '2025-02-01'),
(17, 4, '2025-02-01'),
(18, 4, '2025-02-01'),
(19, 4, '2025-02-01'),
(20, 4, '2025-02-01'),
(21, 5, '2025-02-01'),
(22, 5, '2025-02-01'),
(23, 5, '2025-02-01'),
(24, 5, '2025-02-01'),
(25, 5, '2025-02-01'),
(26, 6, '2025-02-01'),
(27, 6, '2025-02-01'),
(28, 6, '2025-02-01'),
(29, 6, '2025-02-01'),
(30, 6, '2025-02-01'),
(31, 7, '2025-02-01'),
(32, 7, '2025-02-01'),
(33, 7, '2025-02-01'),
(34, 7, '2025-02-01'),
(35, 7, '2025-02-01'),
(36, 8, '2025-02-01'),
(37, 8, '2025-02-01'),
(38, 8, '2025-02-01'),
(39, 8, '2025-02-01'),
(40, 8, '2025-02-01'),
(41, 9, '2025-02-01'),
(42, 9, '2025-02-01'),
(43, 9, '2025-02-01'),
(44, 9, '2025-02-01'),
(45, 9, '2025-02-01'),
(46, 10, '2025-02-01'),
(47, 10, '2025-02-01'),
(48, 10, '2025-02-01'),
(49, 10, '2025-02-01'),
(50, 10, '2025-02-01'),
(51, 1, '2025-02-01');

-- Responsáveis
INSERT INTO Responsavel (Nome, CPF, Foto, Celular, DescricaoTipo, Ativo, DataCadastro, Email, Senha, Master) VALUES
('Mariano Rocha Freitas', '29535505870', NULL, '61998003774', 'Tio', TRUE, CURRENT_TIMESTAMP, 'marianorocha@gmail.com', '12345678', true),
('Fernanda Almeida Costa', '57606986358', NULL, '61914735597', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'fernandaalmeida@gmail.com', '12345678', true),
('Gustavo Henrique Martins', '64281489753', NULL, '61918504663', 'Pai', TRUE, CURRENT_TIMESTAMP, 'gustavohenrique@gmail.com', '12345678', true),
('Patricia Moreira Silva', '42146513817', NULL, '61933715124', 'Avó', TRUE, CURRENT_TIMESTAMP, 'patriciamoreira@gmail.com', '12345678', true),
('Renato Cardoso Lima', '12623605892', NULL, '61995094132', 'Avô', TRUE, CURRENT_TIMESTAMP, 'renatocardoso@gmail.com', '12345678', true),
('Juliana Ferreira Torres', '18940558164', NULL, '61957725269', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'julianaferreira@gmail.com', '12345678', true),
('Carlos Eduardo Barbosa', '73746967593', NULL, '61994927115', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'carloseduardo@gmail.com', '12345678', true),
('Simone Ribeiro Dias', '16799679954', NULL, '61982207558', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'simoneribeiro@gmail.com', '12345678', true),
('Adriano Oliveira Mendes', '66350220225', NULL, '61979646938', 'Avô', TRUE, CURRENT_TIMESTAMP, 'adrianooliveira@gmail.com', '12345678', true),
('Camila Santos Pereira', '35244565876', NULL, '61987348904', 'Avó', TRUE, CURRENT_TIMESTAMP, 'camilasantos@gmail.com', '12345678', true),
('Marcos Paulo Nogueira', '78789052764', NULL, '61995463855', 'Pai', TRUE, CURRENT_TIMESTAMP, 'marcospaulo@gmail.com', '12345678', true),
('Leticia Alves Cardoso', '71486841895', NULL, '61961352757', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'leticiaalves@gmail.com', '12345678', true),
('Fabio Souza Teixeira', '83288289262', NULL, '61934190375', 'Avô', TRUE, CURRENT_TIMESTAMP, 'fabiosouza@gmail.com', '12345678', true),
('Amanda Lima Rodrigues', '77637425893', NULL, '61949083661', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'amandalima@gmail.com', '12345678', true),
('Ricardo Gomes Pinto', '62711383586', NULL, '61962120862', 'Pai', TRUE, CURRENT_TIMESTAMP, 'ricardogomes@gmail.com', '12345678', true),
('Carolina Barros Silva', '99214911363', NULL, '61949960336', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'carolinabarros@gmail.com', '12345678', true),
('Diego Castro Mendes', '23947124923', NULL, '61932002644', 'Tio', TRUE, CURRENT_TIMESTAMP, 'diegocastro@gmail.com', '12345678', true),
('Natalia Fernandes Cruz', '90173786033', NULL, '61910095617', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'nataliafernandes@gmail.com', '12345678', true),
('Roberto Nunes Costa', '48803779327', NULL, '61965965417', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'robertonunes@gmail.com', '12345678', true),
('Beatriz Santos Ribeiro', '77448812107', NULL, '61922079648', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'beatrizsantos@gmail.com', '12345678', true),
('Lucas Martins Carvalho', '40734460999', NULL, '61963475662', 'Tio', TRUE, CURRENT_TIMESTAMP, 'lucasmartins@gmail.com', '12345678', true),
('Larissa Gomes Moura', '84527715213', NULL, '61932575667', 'Tia', TRUE, CURRENT_TIMESTAMP, 'larissagomes@gmail.com', '12345678', true),
('Thiago Pereira Lima', '54042092551', NULL, '61957216432', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'thiagopereira@gmail.com', '12345678', true),
('Jessica Castro Pinto', '90531024518', NULL, '61932581118', 'Tia', TRUE, CURRENT_TIMESTAMP, 'jessicacastro@gmail.com', '12345678', true),
('Rafael Ribeiro Moraes', '49566751335', NULL, '61928312358', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'rafaelribeiro@gmail.com', '12345678', true),
('Tatiane Nunes Silva', '33678450251', NULL, '61972388277', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'tatianenunes@gmail.com', '12345678', true),
('Rodrigo Almeida Castro', '22485969811', NULL, '61911379731', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'rodrigoalmeida@gmail.com', '12345678', true),
('Priscila Silva Barbosa', '96500682949', NULL, '61986596201', 'Avó', TRUE, CURRENT_TIMESTAMP, 'priscilasilva@gmail.com', '12345678', true),
('Marcelo Costa Mendes', '26053226822', NULL, '61929051646', 'Tio', TRUE, CURRENT_TIMESTAMP, 'marcelocosta@gmail.com', '12345678', true),
('Bianca Ferreira Gomes', '69100911821', NULL, '61931328741', 'Tia', TRUE, CURRENT_TIMESTAMP, 'biancaferreira@gmail.com', '12345678', true),
('Felipe Martins Vieira', '44349291245', NULL, '61949123219', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'felipemartins@gmail.com', '12345678', true),
('Aline Barros Cruz', '73794208348', NULL, '61960453286', 'Tia', TRUE, CURRENT_TIMESTAMP, 'alinebarros@gmail.com', '12345678', true),
('Anderson Carvalho Santos', '41488104660', NULL, '61956932525', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'andersoncarvalho@gmail.com', '12345678', true),
('Juliano Ribeiro Pinto', '85185748375', NULL, '61984433730', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'julianoribeiro@gmail.com', '12345678', true),
('Vania Costa Nunes', '77663570583', NULL, '61913588735', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'vaniacosta@gmail.com', '12345678', true),
('Leandro Silva Cardoso', '32843995461', NULL, '61957252145', 'Tio', TRUE, CURRENT_TIMESTAMP, 'leandrosilva@gmail.com', '12345678', true),
('Claudia Pereira Lima', '19750432186', NULL, '61951082227', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'claudiapereira@gmail.com', '12345678', true),
('Daniel Gomes Ribeiro', '55377268455', NULL, '61941485039', 'Avô', TRUE, CURRENT_TIMESTAMP, 'danielgomes@gmail.com', '12345678', true),
('Silvia Martins Carvalho', '99194523350', NULL, '61924861217', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'silviamartins@gmail.com', '12345678', true),
('Eduardo Souza Nogueira', '24397207981', NULL, '61956777829', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'eduardosouza@gmail.com', '12345678', true),
('Marcia Alves Teixeira', '83433397325', NULL, '61961395710', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'marciaalves@gmail.com', '12345678', true),
('Tiago Fernandes Cruz', '49279793566', NULL, '61963915556', 'Tio', TRUE, CURRENT_TIMESTAMP, 'tiagofernandes@gmail.com', '12345678', true),
('Renata Barros Silva', '15990758977', NULL, '61984744683', 'Tia', TRUE, CURRENT_TIMESTAMP, 'renatabarros@gmail.com', '12345678', true),
('Gabriel Castro Mendes', '62928361642', NULL, '61937196662', 'Tio', TRUE, CURRENT_TIMESTAMP, 'gabrielcastro@gmail.com', '12345678', true),
('Fabiana Nunes Costa', '55599703717', NULL, '61982128451', 'Tia', TRUE, CURRENT_TIMESTAMP, 'fabiananunes@gmail.com', '12345678', true),
('Alexandre Santos Ribeiro', '87092939124', NULL, '61913672411', 'Pai', TRUE, CURRENT_TIMESTAMP, 'alexandresantos@gmail.com', '12345678', true),
('Luciana Martins Carvalho', '62362231793', NULL, '61945707220', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'lucianamartins@gmail.com', '12345678', true),
('Bruno Gomes Moura', '71214925393', NULL, '61996255749', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'brunogomes@gmail.com', '12345678', true),
('Debora Pereira Lima', '13381301447', NULL, '61964851540', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'deborapereira@gmail.com', '12345678', true),
('Vitor Castro Pinto', '61934809266', NULL, '61951970262', 'Avô', TRUE, CURRENT_TIMESTAMP, 'vitorcastro@gmail.com', '12345678', true),
('Roberta Ribeiro Moraes', '48196549300', NULL, '61956945102', 'Tia', TRUE, CURRENT_TIMESTAMP, 'robertaribeiro@gmail.com', '12345678', false),
('Fernando Nunes Silva', '33057357036', NULL, '61949679452', 'Avô', TRUE, CURRENT_TIMESTAMP, 'fernandonunes@gmail.com', '12345678', false),
('Vanessa Almeida Castro', '28577035406', NULL, '61951214376', 'Tia', TRUE, CURRENT_TIMESTAMP, 'vanessaalmeida@gmail.com', '12345678', false),
('Guilherme Silva Barbosa', '22252222435', NULL, '61987904356', 'Avô', TRUE, CURRENT_TIMESTAMP, 'guilhermesilva@gmail.com', '12345678', false),
('Carla Costa Mendes', '34180682047', NULL, '61981130953', 'Responsável', TRUE, CURRENT_TIMESTAMP, 'carlacosta@gmail.com', '12345678', false),
('Kushina Uzumaki', '11111111111', NULL, '61900000001', 'Mãe', TRUE, CURRENT_TIMESTAMP, 'kushina@gmail.com', '12345678', true),
('Minato Namikaze', '22222222222', NULL, '61900000002', 'Pai', TRUE, CURRENT_TIMESTAMP, 'minato@gmail.com', '12345678', true);

-- ResponsávelAluno
INSERT INTO ResponsavelAluno (IdResponsavel, IdAluno) VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4),
(5, 5),
(6, 6),
(7, 7),
(8, 8),
(9, 9),
(10, 10),
(11, 11),
(12, 12),
(13, 13),
(14, 14),
(15, 15),
(16, 16),
(17, 17),
(18, 18),
(19, 19),
(20, 20),
(21, 21),
(22, 22),
(23, 23),
(24, 24),
(25, 25),
(26, 26),
(27, 27),
(28, 28),
(29, 29),
(30, 30),
(31, 31),
(32, 32),
(33, 33),
(34, 34),
(35, 35),
(36, 36),
(37, 37),
(38, 38),
(39, 39),
(40, 40),
(41, 41),
(42, 42),
(43, 43),
(44, 44),
(45, 45),
(46, 46),
(47, 47),
(48, 48),
(49, 49),
(50, 50),
(51, 1),
(52, 2),
(53, 3),
(54, 4),
(55, 5),
(56, 51),
(57, 51);

-- Extras
-- Checklist
INSERT INTO Checklist (Descricao, Ativo) VALUES
('Rotina de Higiene', TRUE),
('Rotina de Sono', TRUE),
('Rotina de Alimentação', TRUE);

-- Medicação
INSERT INTO Medicacao (IdResponsavel, IdAluno, Nome, DescFrequencia, Dosagem, Receita, DataIni, DataFim, Diario, Semanal) VALUES
(1, 1, 'Paracetamol', 'De 8 em 8 horas', '10ml', NULL, '2025-01-01', '2025-12-31', TRUE, FALSE),
(2, 2, 'Vitamina C', '1 vez ao dia', '5ml', NULL, '2025-01-01', '2025-12-31', TRUE, FALSE),
(3, 3, 'Antibiótico', 'De 12 em 12 horas', '7ml', NULL, CURRENT_DATE - interval '1 day', CURRENT_DATE + interval '7 days', TRUE, FALSE);

-- Administração
INSERT INTO AdministracaoMedicacao (IdMedicacao, IdFuncionario, Data, Hora, HoraInfo, DataHoraSysDate) VALUES
(1, 3, CURRENT_DATE, '08:00', '08:05', CURRENT_TIMESTAMP),
(2, 4, CURRENT_DATE, '13:00', '13:02', CURRENT_TIMESTAMP);

-- Rotina Diária
INSERT INTO RotinaChecklist (IdChecklist, IdAluno, IdFuncionario, DataHoraSys, RotinaFeita, ObsDeNao) VALUES
(1, 1, 3, CURRENT_TIMESTAMP, TRUE, NULL),
(3, 2, 4, CURRENT_TIMESTAMP, FALSE, 'Aluno recusou o lanche'),
(3, 3, 5, CURRENT_TIMESTAMP, TRUE, 'Comeu tudo'),
(2, 1, 3, CURRENT_TIMESTAMP, TRUE, 'Dormiu por 40 min'),
(1, 4, 3, CURRENT_TIMESTAMP, TRUE, NULL),
(3, 5, 3, CURRENT_TIMESTAMP, TRUE, NULL),
(2, 6, 4, CURRENT_TIMESTAMP, FALSE, 'Agitado');

-- Avisos
INSERT INTO Aviso (IdTurma, IdResponsavel, DataEntrada, DataSaida, Titulo, Descricao, DataCadastro) VALUES
(NULL, NULL, CURRENT_DATE, CURRENT_DATE + interval '7 days', 'Aviso Geral da Escola', 'Informamos que amanhã haverá atividade especial para todas as turmas. Pedimos que os responsáveis fiquem atentos aos horários de entrada e saída.', CURRENT_DATE),
(5, NULL, CURRENT_DATE, CURRENT_DATE + interval '7 days', 'Atividade do 3º Ano A', 'A turma 3º Ano A terá uma atividade pedagógica especial nesta semana. Pedimos que os responsáveis acompanhem os materiais enviados.', CURRENT_DATE),
(NULL, NULL, CURRENT_DATE, CURRENT_DATE + interval '7 days', 'Convocação de Responsável', 'Solicitamos o comparecimento da pessoa responsável para conversar sobre o acompanhamento escolar da criança.', CURRENT_DATE);

-- AvisoResponsavel
-- ID 3 do aviso eh o Especifico, ID 56 eh a Kushina
INSERT INTO AvisoResponsavel (IdAviso, IdResponsavel) VALUES
(3, 56);


-- Entrada e Saída
INSERT INTO EntradaSaida (IdFuncionario, IdAluno, IdResponsavel, Descricao, DataHoraSys) VALUES
(8, 1, 1, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 2, 2, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 3, 3, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 4, 4, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 5, 5, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 6, 6, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 7, 7, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 8, 8, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 9, 9, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 10, 10, 'ENTRADA', CURRENT_TIMESTAMP),
(8, 1, 1, 'SAÍDA', CURRENT_TIMESTAMP + interval '5 hours'),
(8, 2, 2, 'SAÍDA', CURRENT_TIMESTAMP + interval '5 hours'),
(8, 3, 3, 'SAÍDA', CURRENT_TIMESTAMP + interval '5 hours');
