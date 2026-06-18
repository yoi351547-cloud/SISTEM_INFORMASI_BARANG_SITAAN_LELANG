import authService from './auth.service.js';

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const payload = await authService.login({ email, password });
    res.json({
      success: true,
      message: 'Login berhasil',
      token: payload.token,
      user: payload.user,
      role: payload.role,
    });
  } catch (error) {
    next(error);
  }
};

export const register = async (req, res, next) => {
  try {
    const { nama_lengkap, nik, email, no_hp, password } = req.body;
    const foto_ktp = req.file ? req.file.path.replace(/\\/g, '/') : null;

    const payload = await authService.register({ nama_lengkap, nik, email, no_hp, password, foto_ktp });
    res.status(201).json(payload);
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    await authService.logout(req.user.id);
    res.json({ success: true, message: 'Logout berhasil' });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await authService.getProfile(req.user.id);
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

export const me = async (req, res, next) => {
  try {
    const user = await authService.getProfile(req.user.id);
    res.json({ success: true, user, role: user.role });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { nama_lengkap, no_hp, foto_profil } = req.body;
    const user = await authService.updateProfile(req.user.id, { nama_lengkap, no_hp, foto_profil });
    res.json({ success: true, message: 'Profil berhasil diperbarui', user });
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const payload = await authService.forgotPassword(email);
    res.json(payload);
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const payload = await authService.resetPassword(token, password);
    res.json(payload);
  } catch (error) {
    next(error);
  }
};
