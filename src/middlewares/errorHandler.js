const errorHandler = (err, req, res, next) => {
  res.status(500).json({
    message: 'Something wen wrong',
    error: err.message,
  });
};

export default errorHandler;
