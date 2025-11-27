const db = require('../data/connection');

const novaOficina = async (req, res) => {
  const { nome, categoria, vagas } = req.body;
  try {
    const nO = await db.query('insert into oficinas values(default,?,?,?)', [nome, categoria, vagas]);
    const novaOficina = {
      id: nO[0].insertId,
      nome: nome,
      categoria: categoria,
      vagas: vagas
    };
    res.status(201).json(novaOficina).end();
  } catch (error) {
    console.log(error)
    res.status(500).end();
  }
};

const listaOficina = async (req, res) => {
  try {
    const lista = await db.query('select*from oficinas');
    res.send(lista[0]).status(200).end();
  } catch {
    res.status(401).json({
      msg: 'nao encntrado'
    }).end();
  }
};

const atualizaOficina = async (req, res) => {
  const id = req.params.id;
  const { nome, categoria, vagas } = req.body;
  try {
    const atualiza = await db.query('update oficinas set nome=?, categoria=?,vagas=? where id=?', [nome, categoria, vagas, id]);

    const info = { msg: '' };

    if (atualiza[0].affectedRows === 1) {
      info.msg = 'atualizada';
    } else if (atualiza[0].affectedRows === 0) {
      info.msg = 'nao encontrada';
    }
    res.status(200).send(info).end();
  } catch (error) {
    console.log(error)
    res.status(500).end();
  }
};

const apagaOficina = async (req, res) => {
  try {
    const id = req.params.id;
    const apaga = await db.query('delete from oficinas where id=?', [id]);
    res.status(201).send('excluido com sucesso').end();
  } catch (err) {
    res.json(err).end();
  }
};

module.exports = {
  novaOficina,
  listaOficina,
  atualizaOficina,
  apagaOficina
}