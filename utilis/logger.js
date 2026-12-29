function getTimestamp() {
  return new Date().toISOString().replace('T', ' ').substring(0, 19);
}

const logger = {
  info: (message) => console.log(`[${getTimestamp()}] [INFO]  ${message}`),
  pass: (message) => console.log(`[${getTimestamp()}] [PASS]  ${message}`),
  warn: (message) => console.warn(`[${getTimestamp()}] [WARN]  ${message}`),
  error: (message) => console.error(`[${getTimestamp()}] [ERROR] ${message}`),
};

module.exports = { logger };