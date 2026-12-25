import express from 'express';
import utils from '../utils/index.js';
import ctrl from '../controllers/authControllers.js';
import middlewares from '../middlewares/index.js';
import usersSchemas from '../validation/user.js';

const authRouter = express.Router();

//signup
authRouter.post(
  '/register',
  middlewares.validateBody(usersSchemas.schemas.registerSchema),
  utils.ctrlWrapper(ctrl.register),
);

//login
authRouter.post(
  '/login',
  middlewares.validateBody(usersSchemas.schemas.loginUserSchema),
  utils.ctrlWrapper(ctrl.loginUserController),
);

//logout
authRouter.post('/logout', utils.ctrlWrapper(ctrl.logoutUserController));

//refresh
authRouter.post(
  '/refresh',
  utils.ctrlWrapper(ctrl.refreshUserSessionController),
);

//reset-email
authRouter.post(
  '/send-reset-email',
  middlewares.validateBody(usersSchemas.schemas.requestResetEmailSchema),
  utils.ctrlWrapper(ctrl.requestResetEmailController),
);

export default authRouter;
