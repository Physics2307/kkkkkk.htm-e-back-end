const express=require('express');

const inscricaoRoutes=express.Router();
 
const inscricaoControllers=require('../controllers/inscricao.controllers');

inscricaoRoutes.get('/novainscricao',inscricaoControllers.novaInscricao);
inscricaoRoutes.get('/listainscricoes',inscricaoControllers.listaInscricao);
inscricaoRoutes.put('/atualizainscricao/:id',inscricaoControllers.atualizaInscricao);
inscricaoRoutes.delete('/excluiinscricao/:id',inscricaoControllers.apagaInscricao);
inscricaoRoutes.get('/inscricoesNomes/:nome',inscricaoControllers.inscricoesOficinas);
inscricaoRoutes.get('/inscricoesCategorias/:categoria',inscricaoControllers.inscricoesCategoria);

module.exports=inscricaoRoutes;

