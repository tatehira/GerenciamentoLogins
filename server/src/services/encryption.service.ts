import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const ALGORITHM = 'aes-256-gcm';
// Ensure this key is 32 bytes. In production, this should be a robust secret.
// For this local setup, we'll derive or use a fixed string if env is missing (NOT recommended for prod).
const SECRET_KEY = process.env.ENCRYPTION_KEY || 'my_super_secret_key_32_chars_long!!';

// Ensure key is exactly 32 bytes
const keyBuffer = crypto.scryptSync(SECRET_KEY, 'salt', 32);

export const encrypt = (text: string) => {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITHM, keyBuffer, iv);

    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    const authTag = cipher.getAuthTag();

    return {
        encrypted,
        iv: iv.toString('hex'),
        authTag: authTag.toString('hex')
    };
};

export const decrypt = (encrypted: string, ivHex: string, authTagHex: string) => {
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');

    const decipher = crypto.createDecipheriv(ALGORITHM, keyBuffer, iv);
    decipher.setAuthTag(authTag);

    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
};
