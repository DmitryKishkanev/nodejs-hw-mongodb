import express from 'express';
import utils from '../utils/index.js';
import ctrl from '../controllers/contactsControllers.js';
import middlewares from '../middlewares/index.js';
import contactSchemas from '../validation/contact.js';

const contactsRouter = express.Router();

contactsRouter.use(middlewares.authenticate);

contactsRouter.get('/', utils.ctrlWrapper(ctrl.getAllContactsCtrl));

contactsRouter.get(
  '/:id',
  middlewares.isValidId,
  utils.ctrlWrapper(ctrl.getOneContactCtrl),
);

contactsRouter.post(
  '/',
  middlewares.validateBody(contactSchemas.schemas.createContactSchema),
  utils.ctrlWrapper(ctrl.createContactCtrl),
);

contactsRouter.patch(
  '/:id',
  middlewares.isValidId,
  middlewares.validateBody(contactSchemas.schemas.updateContactSchema),
  utils.ctrlWrapper(ctrl.updateContactCtrl),
);

contactsRouter.delete(
  '/:id',
  middlewares.isValidId,
  utils.ctrlWrapper(ctrl.deleteContactCtrl),
);

export default contactsRouter;
