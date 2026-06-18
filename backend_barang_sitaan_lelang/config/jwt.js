import dotenv from 'dotenv';

dotenv.config();

export default {
  secret: process.env.JWT_SECRET || 'supersecretjwtkey',
  expiresIn: process.env.JWT_EXPIRES_IN || '8h',
};
