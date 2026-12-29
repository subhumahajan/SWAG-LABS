const crypto = require('crypto');
require('dotenv').config();

const ALGORITHM = 'aes-256-cbc';
const SECRET = process.env.CRYPTO_SECRET || 'default-secret-change-me';
const SALT = process.env.CRYPTO_SALT || 'default-salt-change-me';

// Must use the exact same Secret + Salt to derive the matching 32-byte key
const KEY = crypto.scryptSync(SECRET, SALT, 32);

function decrypt(encryptedValue) {
  const [ivHex, encryptedText] = encryptedValue.split(':');
  const iv = Buffer.from(ivHex, 'hex');

  const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
  let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
  decrypted += decipher.final('utf8');

  return decrypted;
}

module.exports = { decrypt };