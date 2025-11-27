require('dotenv').config();
const express=require('express');
const cors=require('cors');
const app=express();
const port=3000;

const alunosRoutes=require('./src/routes/alunos.routes');
const inscricaoRoutes=require('./src/routes/inscricao.routes');
const oficinasRoutes=require('./src/routes/oficinas.routes');

app.use(express.json());
app.use(cors());

app.use(alunosRoutes);
app.use(inscricaoRoutes);
app.use(oficinasRoutes);

app.listen(port,()=>{
    console.log('servidor online na porta'+port);
});