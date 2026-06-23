export function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500
  const message = err.message || 'Erro interno do servidor'

  if (process.env.NODE_ENV !== 'production') {
    console.error(`[${req.method}] ${req.path} →`, err)
  }

  return res.status(status).json({
    error: message,
    code: err.code || status,
  })
}