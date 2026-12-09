import express, { Router, type Express ,type Request, type Response } from 'express'
import { router } from './routes/index.js';
import { connectToMongoDB } from './config/db.js';


const app: Express= express();

app.use('/api/v1',router);

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World')
})

app.listen(5000, () => {
  connectToMongoDB();
  console.log('Server is running on http://localhost:5000')
})