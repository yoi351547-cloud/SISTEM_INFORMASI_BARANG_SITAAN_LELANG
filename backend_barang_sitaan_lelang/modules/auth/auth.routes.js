import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  loginValidation,
  registerValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
  profileValidation,
} from './auth.validation.js';
import {
  login,
  register,
  logout,
  me,
  getProfile,
  updateProfile,
  forgotPassword,
  resetPassword,
} from './auth.controller.js';
import { authenticateToken } from '../../middlewares/authMiddleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsFolder = path.join(__dirname, '../../uploads/ktp');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsFolder),
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname);
    cb(null, `ktp_${Date.now()}${extension}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png'];
    cb(null, allowedTypes.includes(file.mimetype));
  },
});

const router = Router();
router.post('/login', loginValidation, login);
router.post('/register', upload.single('foto_ktp'), registerValidation, register);
router.post('/logout', authenticateToken, logout);
router.get('/me', authenticateToken, me);
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, profileValidation, updateProfile);
router.post('/forgot-password', forgotPasswordValidation, forgotPassword);
router.post('/reset-password', resetPasswordValidation, resetPassword);

export default router;
