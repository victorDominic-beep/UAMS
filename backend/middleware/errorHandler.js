const HttpError = require("../utils/httpError")

function redactErrorText(value, req) {
  let text = String(value || "")
  const sensitiveValues = [
    req?.body?.password,
    req?.body?.currentPassword,
    req?.body?.newPassword,
    req?.body?.token,
    req?.get?.("authorization"),
    process.env.JWT_SECRET,
    process.env.UAMS_ADMIN_BOOTSTRAP_SECRET,
  ].filter((item) => typeof item === "string" && item.length > 0)

  for (const secret of sensitiveValues.sort((a, b) => b.length - a.length)) {
    text = text.split(secret).join("[REDACTED]")
  }

  return text
    .replace(/\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}/g, "[REDACTED_BCRYPT_HASH]")
    .replace(/\beyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, "[REDACTED_JWT]")
}

function notFound(req, res) {
  res.status(404).json({
    success: false,
    error: "Route not found",
    path: req.originalUrl,
  })
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)

  const prismaStatus = {
    P2002: 409,
    P2003: 400,
    P2025: 404,
    P2034: 409,
  }[error.code]
  const statusCode =
    error instanceof HttpError
      ? error.statusCode
      : prismaStatus || (error.statusCode && error.statusCode >= 400 && error.statusCode < 600
        ? error.statusCode
        : 500)

  if (statusCode === 500) {
    console.error("Unhandled application error", {
      method: req.method,
      path: req.originalUrl,
      name: error.name || "Error",
      message: redactErrorText(error.message, req),
      stack: redactErrorText(error.stack, req),
    })
  }

  const response = {
    success: false,
    error: statusCode === 500 ? "Internal server error" : error.message,
  }

  if (error.details) response.details = error.details
  if (process.env.NODE_ENV !== "production" && statusCode === 500)
    response.stack = error.stack

  res.status(statusCode).json(response)
}

module.exports = { notFound, errorHandler }
