import express from 'express';
import pino from 'pino-http';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import utils from './utils/index.js';
import sharedRouter from './routers/index.js';
import middlewares from './middlewares/index.js';

const PORT = Number(utils.getEnvVar('PORT', '3000'));

export const setupServer = () => {
  const app = express();
  app.use(
    pino({
      transport: {
        target: 'pino-pretty',
      },
    }),
  );
  app.use(cors());
  app.use(express.json());
  app.use(cookieParser());
  app.use(sharedRouter);

  app.use(middlewares.notFoundHandler);

  app.use(middlewares.errorHandler);

  app.listen(PORT, () => {
    console.log(`Server is running. Use our API on port: ${PORT}`);
  });
};
