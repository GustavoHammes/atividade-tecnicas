import express from 'express';
import connect from './models/connection';
import routes from './routes';
import dotenv from 'dotenv';

// Carrega variáveis de ambiente do arquivo .env (se existir)
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware para aceitar JSON no corpo das requisições
app.use(express.json());

// Conecta ao banco de dados
connect();

// Carrega todas as rotas
app.use(routes);

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor Exer02 rodando na porta ${PORT}`);
});