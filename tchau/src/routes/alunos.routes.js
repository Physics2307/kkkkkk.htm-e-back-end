const express=require('express');

const alunosRoutes=express.Router();
 
const alunosControllers=require('../controllers/alunos.controllers');

alunosRoutes.get('/novoaluno',alunosControllers.novoAluno);
alunosRoutes.get('/listaalunos',alunosControllers.listaAluno);
alunosRoutes.put('/atualizaaluno/:id',alunosControllers.atualizaAluno);
alunosRoutes.delete('/excluialuno/:id',alunosControllers.apagaAluno);

module.exports=alunosRoutes;