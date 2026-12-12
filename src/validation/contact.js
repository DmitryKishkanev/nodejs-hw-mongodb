import { Schema, model } from 'mongoose';
import Joi from 'joi';

const contactSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    phoneNumber: {
      type: String,
      required: true,
    },

    email: {
      type: String,
    },

    isFavourite: {
      type: Boolean,
      default: false,
    },

    contactType: {
      type: String,
      required: true,
      enum: ['work', 'home', 'personal'],
      default: 'personal',
    },
  },
  { versionKey: false, timestamps: true },
);

const createConactSchema = Joi.object({
  name: Joi.string().required(),
  phoneNumber: Joi.string().required(),
  email: Joi.string().required(),
  isFavourite: Joi.string().required(),
});

const schemas = {
  createConactSchema,
};

const Contact = model('contact', contactSchema);

export default { Contact, schemas };
