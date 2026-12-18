import { Schema, model } from 'mongoose';
import Joi from 'joi';

const sessionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'user',
    },

    accessToken: {
      type: String,
      required: true,
    },

    refreshToken: {
      type: String,
      required: true,
    },

    accessTokenValidUntil: {
      type: Date,
      required: true,
    },

    refreshTokenValidUntil: {
      type: Date,
      required: true,
    },
  },
  { versionKey: false, timestamps: true },
);

const Session = model('user', sessionSchema);

export default Session;
