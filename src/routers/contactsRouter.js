import express from 'express';
import ctrl from '../controllers/contactsControllers.js';

const contactsRouter = express.Router();

contactsRouter.get('/', ctrl.getAllContacts);

contactsRouter.get('/:id', ctrl.getOneContact);

export default contactsRouter;
