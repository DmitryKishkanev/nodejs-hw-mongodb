const errorHandler = (err, req, res, next) => {
  res.status(500).json({
    mуssage: 'Something wen wrong',
    error: err.message,
  });
};

export default errorHandler;
