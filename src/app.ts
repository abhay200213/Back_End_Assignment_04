import express from 'express';
import morgan from 'morgan';
import v1Routes from './api/v1/routes';

const app = express();

app.use(express.json());
app.use(morgan('dev'));

app.use('/api/v1', v1Routes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

export default app;
