const db = require('../data/connection');

const novaInscricao = async (req, res) => {
    const { data_servico, id_aluno, id_oficina } = req.body;
    try {
        const nI = await db.query('insert into inscricoes values(default,?,?,?)', [data_servico, id_aluno, id_oficina]);
        const novaInscricao = {
            id: nI[0].insertId,
            data_servico: data_servico,
            id_aluno: id_aluno,
            id_oficina: id_oficina
        };
        res.status(201).json(novaInscricao).end();
    } catch (error) {
        console.log(error)
        res.status(500).json(error).end();
    }
};

const listaInscricao = async (req, res) => {
    try {
        const lista = await db.query('select*from inscricoes');
        res.send(lista[0]).status(200).end();
    } catch {
        res.status(401).json({
            msg: 'nao encontrado'
        }).end();
    }
};

const atualizaInscricao = async (req, res) => {
    const id = req.params.id;
    const { data_inscricao, id_aluno, id_oficina } = req.body;
    try {
        const atualiza = await db.query('update inscricoes set data_inscricao=?,id_aluno=?,id_oficina=? where id=?', [data_inscricao, id_aluno, id_oficina, id]);

        const info = { msg: '' };

        if (atualiza[0].affectedRows === 1) {
            info.msg = 'atualizada';
        } else if (atualiza[0].affectedRows === 0) {
            info.msg = 'nao encontrado';
        }
        res.status(200).send(info).end();
    } catch (error) {
        console.log(error)
        res.status(500).end();
    }
};

const apagaInscricao = async (req, res) => {
    try {
        const id = req.params.id;
        const apaga = await db.query('delete from inscricoes where id=?', [id]);
        res.status(201).send('excluido com sucesso').end();
    } catch (err) {
        res.json(err).end();
    }
};

const inscricoesOficinas = async (req, res) => {
    try {
        const nome = req.params.nome;
        const contagem = await db.query('select nome, count(nome) from inscricoes inner join oficinas on inscricoes.id_oficina = oficinas.id where oficinas.nome=?', [nome]);
        res.send(contagem[0]).status(201).end();
    } catch(error){
        console.log(error);
        res.json({
            msg: 'nao foi possivel calcular'
        }).end();
    }
};

const inscricoesCategoria = async (req, res) => {
try{
const categoria=req.params.categoria;
const contagem=await db.query('select categoria, count(categoria) from inscricoes inner join oficinas on inscricoes.id_oficina = oficinas.id where oficinas.categoria=?',[categoria]);
res.send(contagem[0]).status(201).end();
}catch(error){
console.log(error)
res.json({
    msg:'nao foi possivel calcular'
}).end();
}
};

module.exports = {
    novaInscricao,
    listaInscricao,
    atualizaInscricao,
    apagaInscricao,
    inscricoesOficinas,
    inscricoesCategoria
}