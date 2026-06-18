import { body, validationResult } from 'express-validator';

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

export const loginValidation = [
  body('email').isEmail().withMessage('Email tidak valid'),
  body('password').notEmpty().withMessage('Password wajib diisi'),
  handleValidation,
];

export const registerValidation = [
  body('nama_lengkap').notEmpty().withMessage('Nama lengkap wajib diisi'),
  body('nik')
    .optional({ checkFalsy: true })
    .matches(/^\d{16}$/)
    .withMessage('NIK harus 16 digit angka jika diisi'),
  body('email').isEmail().withMessage('Email tidak valid'),
  body('no_hp').notEmpty().withMessage('Nomor HP wajib diisi'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password minimal 8 karakter'),
  handleValidation,
];

export const forgotPasswordValidation = [
  body('email').isEmail().withMessage('Email tidak valid'),
  handleValidation,
];

export const resetPasswordValidation = [
  body('token').notEmpty().withMessage('Token reset password wajib'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password minimal 8 karakter'),
  handleValidation,
];

export const profileValidation = [
  body('nama_lengkap').optional().notEmpty().withMessage('Nama lengkap wajib diisi'),
  body('no_hp').optional().notEmpty().withMessage('Nomor HP wajib diisi'),
  body('foto_profil').optional().isString(),
  handleValidation,
];
