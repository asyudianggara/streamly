/**
 * Backend utility functions
 */

/**
 * Generate strong JWT secret
 */
const generateJWTSecret = () => {
  return require("crypto").randomBytes(32).toString("hex");
};

/**
 * Validate email format
 */
const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Paginate array atau database result
 */
const paginate = (array, page = 1, limit = 10) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  return {
    data: array.slice(startIndex, endIndex),
    pagination: {
      total: array.length,
      page,
      limit,
      pages: Math.ceil(array.length / limit),
    },
  };
};

/**
 * Format error response
 */
const formatErrorResponse = (statusCode, message) => {
  return {
    error: message,
    status: statusCode,
    timestamp: new Date().toISOString(),
  };
};

/**
 * Format success response
 */
const formatSuccessResponse = (data, message = null) => {
  const response = { data };
  if (message) response.message = message;
  return response;
};

module.exports = {
  generateJWTSecret,
  isValidEmail,
  paginate,
  formatErrorResponse,
  formatSuccessResponse,
};
