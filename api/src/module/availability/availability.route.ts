
import express, { type Express ,type Request, type Response } from 'express'

export const availabilityrouter = express.Router();

availabilityrouter.get('/', (req: Request, res: Response) => {
  res.send('server is available');
});


availabilityrouter.get('/events', (req: Request, res: Response) => {
  res.send('events is available');
});
