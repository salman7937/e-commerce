class AppError extends Error {
    constructor(errorCodeObj, customMessage = null) {
      super(customMessage || errorCodeObj.message);
      this.code = errorCodeObj.code;
      this.statusCode = errorCodeObj.statusCode;
  
      // Stack trace clean rakhne ke liye
      Error.captureStackTrace(this, this.constructor);
    }
  }
  
  module.exports = AppError;
  