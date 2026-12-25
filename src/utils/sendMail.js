import nodemailer from 'nodemailer';
import { SMTP } from '../constants/index.js';
import getEnvVar from './getEnvVar.js';

const transporter = nodemailer.createTransport({
  host: getEnvVar(SMTP.SMTP_HOST),
  port: Number(getEnvVar(SMPT.SMPT_PORT)),
  auth: {
    user: getEnvVar(SMPT.SMPT_USER),
    pass: getEnvVar(SMPT.SMPT_PASSWORD),
  },
});

const sendEmail = async (options) => {
  return await transporter.sendMail(options);
};

export default sendEmail;
