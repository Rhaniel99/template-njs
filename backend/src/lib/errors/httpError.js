export function httpError(status, message, code = null) {
  const error = new Error(message)

  error.status = status
  error.statusCode = status

  if (code) {
    error.code = code
  }

  return error
}