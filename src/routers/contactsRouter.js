import express from 'express';
import utils from '../utils/index.js';
import ctrl from '../controllers/contactsControllers.js';
import middlewares from '../middlewares/index.js';
import contactSchemas from '../validation/contact.js';

const contactsRouter = express.Router();

contactsRouter.get(
  '/',
  middlewares.validateBody(contactSchemas.schemas.createConactSchema),
  utils.ctrlWrapper(ctrl.getAllContactsCtrl),
);

contactsRouter.get(
  '/:id',
  middlewares.validateBody(contactSchemas.schemas.createConactSchema),
  utils.ctrlWrapper(ctrl.getOneContactCtrl),
);

contactsRouter.post('/', utils.ctrlWrapper(ctrl.createContactCtrl));

contactsRouter.patch('/:id', utils.ctrlWrapper(ctrl.updateContactCtrl));

contactsRouter.delete('/:id', utils.ctrlWrapper(ctrl.deleteContactCtrl));

export default contactsRouter;
