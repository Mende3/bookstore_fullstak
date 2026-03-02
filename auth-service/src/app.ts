import express from "express";
import morgan from 'morgan';
import authRoutes from './routes/auth.routes';

const app = express ();
app.use (express.json());

app.use(morgan('dev')); // O Morgan é um middleware de logging HTTP para Express

app.use ('/auth', authRoutes); // montar todas nossas rotas

export default app;