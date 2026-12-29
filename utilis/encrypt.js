const crypto = require('crypto');
require('dotenv').config();

const ALGORITHM = 'aes-256-cbc';
const SECRET = process.env.CRYPTO_SECRET || 'default-secret-change-me';
const SALT = process.env.CRYPTO_SALT || 'default-salt-change-me';

// Derive a 32-byte key using Secret + Salt
const KEY = crypto.scryptSync(SECRET, SALT, 32);

function encrypt(plainText) {
  const iv = crypto.randomBytes(16); // Random 16-byte IV for each encryption
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);

  let encrypted = cipher.update(plainText, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  // Store IV and encrypted data together separated by ':'
  return `${iv.toString('hex')}:${encrypted}`;
}

module.exports = { encrypt };