import createHttpError from 'http-errors';

const validateBody = (schema) => async (req, res, next) => {
  try {
    await schema.validateAsync(req.body, {
      abortEarly: false,
    });

    next();
  } catch (err) {
    const error = createHttpError(400, 'Bad Request', {
      errors: err.details.message,
    });

    next(error);
  }
};

// const validateBody = (schema) => async (req, res, next) => {
//   try {
//     await schema.validateAsync(req.body, {
//       abortEarly: false,
//     });

//     next();
//   } catch (err) {
//     const error = createHttpError(400, err.details[0].message, {
//       error: err.details,
//     });

//     next(error);
//   }
// };

export default validateBody;
