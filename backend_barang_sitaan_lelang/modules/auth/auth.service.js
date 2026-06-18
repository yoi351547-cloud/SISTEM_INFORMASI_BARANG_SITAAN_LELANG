import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import authRepository from './auth.repository.js';
import jwtConfig from '../../config/jwt.js';

const createToken = (payload, expiresIn = jwtConfig.expiresIn) =>
  jwt.sign(payload, jwtConfig.secret, { expiresIn });

const sanitizeUser = (user) => {
  const sanitized = { ...user };
  delete sanitized.password;
  return sanitized;
};

const login = async ({ email, password }) => {
  const user = await authRepository.findUserByEmail(email);
  if (!user) {
    throw { status: 401, message: 'Email atau password salah' };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw { status: 401, message: 'Email atau password salah' };
  }

  await authRepository.updateLastLogin(user.id);
  await authRepository.insertActivityLog(user.id, 'Login berhasil');

  const token = createToken({
    id: user.id,
    email: user.email,
    role_id: user.role_id,
    role: user.role,
  });

  return { token, user: sanitizeUser(user), role: user.role };
};

const register = async ({ nama_lengkap, nik, email, no_hp, password, foto_ktp }) => {
  const existingEmail = await authRepository.findUserByEmail(email);
  if (existingEmail) {
    throw { status: 400, message: 'Email sudah terdaftar' };
  }

  const existingNik = nik ? await authRepository.findUserByNik(nik) : null;
  if (existingNik) {
    throw { status: 400, message: 'NIK sudah terdaftar' };
  }

  const roleId = await authRepository.getOrCreateRoleIdByName('Peserta Lelang');
  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await authRepository.createUser({
    role_id: roleId,
    nama_lengkap,
    email,
    password: hashedPassword,
    no_hp,
    status: 'active',
  });

  await authRepository.createPeserta({
    user_id: user.id,
    nik: nik || null,
    foto_ktp: foto_ktp || null,
    status_verifikasi: 'pending',
  });
  await authRepository.insertActivityLog(user.id, 'Registrasi peserta lelang berhasil');

  return {
    success: true,
    message: 'Registrasi berhasil',
  };
};

const logout = async (userId) => {
  if (userId) {
    await authRepository.insertActivityLog(userId, 'Logout berhasil');
  }
  return { success: true, message: 'Logout berhasil' };
};

const getProfile = async (userId) => {
  const user = await authRepository.findUserById(userId);
  if (!user) {
    throw { status: 404, message: 'Pengguna tidak ditemukan' };
  }
  return sanitizeUser(user);
};

const updateProfile = async (userId, updates) => {
  const user = await authRepository.findUserById(userId);
  if (!user) {
    throw { status: 404, message: 'Pengguna tidak ditemukan' };
  }

  const updatedUser = await authRepository.updateUserProfile({ id: userId, ...updates });
  await authRepository.insertActivityLog(userId, 'Profil berhasil diperbarui');
  return sanitizeUser(updatedUser);
};

const forgotPassword = async (email) => {
  const user = await authRepository.findUserByEmail(email);
  if (!user) {
    throw { status: 404, message: 'Email tidak ditemukan' };
  }

  const resetToken = createToken({ id: user.id, email: user.email, purpose: 'reset_password' }, '1h');
  await authRepository.insertActivityLog(user.id, 'Permintaan reset password dibuat');

  return {
    success: true,
    message: 'Permintaan reset password berhasil. Silakan periksa email Anda untuk instruksi selanjutnya.',
    token: process.env.NODE_ENV !== 'production' ? resetToken : undefined,
  };
};

const resetPassword = async (token, password) => {
  let payload;
  try {
    payload = jwt.verify(token, jwtConfig.secret);
  } catch (error) {
    throw { status: 401, message: 'Token reset password tidak valid atau telah kadaluarsa' };
  }

  if (payload.purpose !== 'reset_password') {
    throw { status: 401, message: 'Token reset password tidak valid' };
  }

  const user = await authRepository.findUserById(payload.id);
  if (!user) {
    throw { status: 404, message: 'Pengguna tidak ditemukan' };
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  await authRepository.updateUserPassword(user.id, hashedPassword);
  await authRepository.insertActivityLog(user.id, 'Password berhasil direset');

  return {
    success: true,
    message: 'Reset password berhasil',
  };
};

export default {
  login,
  register,
  logout,
  getProfile,
  updateProfile,
  forgotPassword,
  resetPassword,
};
