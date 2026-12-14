import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRouter from './routes/auth.routes.ts';
import { errorHandler } from './errors/app.error.ts';

const app = express();

// Middlewares
app.use(cors({
    origin: "http://localhost:8081",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
app.get('/', (req, res) => {
  res.json({
    message: 'API funcionando!',
  })
});

app.use(authRouter);

// ERROR HANDLER
app.use(errorHandler);

export default app;