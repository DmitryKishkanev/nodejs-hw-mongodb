import { Router } from 'express';
import contactsRouter from './contactsRouter.js';
import authRouter from './authRouter.js';

const sharedRouter = Router();

sharedRouter.use('/api/contacts', contactsRouter);
sharedRouter.use('/api/auth', authRouter);

export default sharedRouter;
