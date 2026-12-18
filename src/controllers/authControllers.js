import services from '../services/auth.js';

const register = async (req, res) => {
  const user = await services.registerUser(req.body);

  res.status(201).json({
    status: 201,
    message: 'Successfully registered a user',
    data: user,
  });
};

const loginUserController = async (req, res) => {
  await services.loginUser(req.body);
};

export default { register, loginUserController };
