const db=require('../data/connection');

const novoAluno=async(req,res)=>{
const{nome, turma}=req.body;
try{
const nA=await db.query('insert into alunos values(default,?,?)',[nome,turma]);
const novoAluno={
    id:nA[0].insertId,
    nome:nome,
    turma:turma
};
res.status(201).json(novoAluno).end();
}catch(error){
console.log(error);
res.status(500).json(error).end();
}
};

const listaAluno=async(req,res)=>{
try{
const lista=await db.query('select*from alunos');
res.send(lista[0]).status(200).end();
}catch{
res.status(401).json({
    msg:'lista não encontrada'
}).end();
}
};

const atualizaAluno=async(req,res)=>{
const id=req.params.id;
const{nome, turma}=req.body;
try{
const atualiza=await db.query('update alunos set nome=?, turma=? where id=?',[nome, turma, id]);

const info={msg:''};

if(atualiza[0].affectedRows===1){
info.msg='atualizado';
}else if(atualiza[0].affectedRows===0){
info.msg='nao encontrado';
}
res.status(200).send(info).end();
}catch(error){
console.log(error)
res.status(500).end();
}
};

const apagaAluno=async(req,res)=>{
try{
const id=req.params.id;
const apaga=await db.query('delete from alunos where id=?',[id]);
res.status(201).send('excluido com sucesso').end();
}catch(error){
console.log(error)
res.status(500).end();
}
};

module.exports={
    novoAluno,
    listaAluno,
    atualizaAluno,
    apagaAluno
}