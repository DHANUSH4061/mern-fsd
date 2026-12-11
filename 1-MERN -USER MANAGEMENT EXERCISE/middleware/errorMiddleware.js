const errorMiddleware = (error, _req, res, _next) => {
  if (error.statusCode === 400) {
    return res.status(400).json({ message: error.message });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "Email address is already in use" });
  }

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }

  console.error(error);
  res.status(500).json({ message: "Internal server error" });
};

module.exports = errorMiddleware;
