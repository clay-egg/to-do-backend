import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import todoRoutes from './routes/todos';

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/todos', todoRoutes);

app.get('/', (req, res) => res.send('Todo API running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
