export function notFound(req, res, next) {
  const error = new Error(`Not found: ${req.originalUrl}`)
  error.statusCode = 404
  next(error)
}

export function errorHandler(error, req, res, next) {
  let status = error.statusCode || 500

  if (error.name === 'ZodError') {
    status = 400
  } else if (error.name === 'CastError') {
    status = 404
  } else if (error.code === 11000) {
    status = 400
  }

  let message = error.message || 'Something went wrong'
  if (error.name === 'ZodError' && Array.isArray(error.issues)) {
    message = error.issues.map((issue) => issue.message).join('. ')
  } else if (error.name === 'ZodError' && Array.isArray(error.errors)) {
    message = error.errors.map((issue) => issue.message).join('. ')
  }

  res.status(status).json({
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  })
}
