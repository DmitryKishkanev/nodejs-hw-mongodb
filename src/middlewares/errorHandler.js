const errorHandler = (err, req, res, next) => {
  res.status(500).json({
    massage: 'Something wen wrong',
    error: err.message,
  });
};

export default errorHandler;
