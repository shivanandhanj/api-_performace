import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDB } from './db.js';
import accountsRouter from './routes/accounts.js';
import loansRouter from './routes/loans.js';
import usersRouter from './routes/users.js';


dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


app.get('/', (_req, res) => res.json({ ok: true }));


app.use('/accounts', accountsRouter);
app.use('/loans', loansRouter);
app.use('/users', usersRouter);


const PORT = process.env.PORT || 5000;


(async () => {
try {
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/fintech_lab';
await connectDB(uri);
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
} catch (err) {
console.error('Failed to start server', err);
process.exit(1);
}
})();