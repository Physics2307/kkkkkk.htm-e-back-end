create table alunos(
  id int auto_increment primary key,
  nome varchar(150),
  turma varchar(20) 
);

table oficinas (
  id int auto_increment primary key,
  nome varchar(150),
  categoria varchar(150),
  vagas 
);

create table inscricoes(
  id int auto_increment primary key,
  data_inscricao date,
  id_aluno int,
  id_oficina int,
  foreign key(id_aluno) references alunos(id),
  foreign key(id_oficina) references oficinas(id)
);

insert into alunos values(default, 'Marcelo Rezende Pinto', 'Sala 01');
insert into alunos values(default, 'José Gomes', 'Sala 03');
insert into alunos values(default, 'Antônio Lindo', 'Sala 04');
insert into alunos values(default, 'Pedro Silva Camargo', 'Sala 02');

insert into oficinas values(default, 'Sala 01', 'Curso de Música', 6);
insert into oficinas values(default, 'Sala 02', 'Curso de Robótica', 3);
insert into oficinas values(default, 'Sala 03', 'Curso de Xadrez', 8);
insert into oficinas values(default, 'Sala 04', 'Curso de Teatro', 10);

insert into inscricoes values(default, '2023-12-01', 2, 3);
insert into inscricoes values(default, '2023-12-02', 1, 1);
insert into inscricoes values(default, '2023-12-03', 3, 4);
insert into inscricoes values(default, '2023-12-04', 4, 2);



select inscricoes.*, count(nome)
from inscricoes
inner join oficinas on inscricoes.id_oficina = oficinas.id where oficinas.nome="Sala 02";



select inscricoes.*, count(categoria)
from inscricoes
inner join oficinas on inscricoes.id_oficina = oficinas.id where oficinas.categoria="Curso de musica";