import mongoose from 'mongoose';
import utils from '../utils/index.js';

export const initMongoConnection = async () => {
  try {
    const user = utils.getEnvVar('MONGODB_USER');
    const pwd = utils.getEnvVar('MONGODB_PASSWORD');
    const url = utils.getEnvVar('MONGODB_URL');
    const db = utils.getEnvVar('MONGODB_DB');

    await mongoose.connect(`mongodb+srv://${user}:${pwd}@${url}/${db}`);

    console.log('Mongo connection successfully established!');
  } catch (error) {
    console.log('Error while setting up mongo connection', error);
    throw error;
  }
};
