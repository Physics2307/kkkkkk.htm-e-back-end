const express=require('express');

const oficinasRoutes=express.Router();
 
const oficinasControllers=require('../controllers/oficinas.controllers');

oficinasRoutes.get('/novaoficina',oficinasControllers.novaOficina);
oficinasRoutes.get('/listaoficinas',oficinasControllers.listaOficina);
oficinasRoutes.put('/atualizaoficina/:id',oficinasControllers.atualizaOficina);
oficinasRoutes.delete('/excluioficina/:id',oficinasControllers.apagaOficina);

module.exports=oficinasRoutes;