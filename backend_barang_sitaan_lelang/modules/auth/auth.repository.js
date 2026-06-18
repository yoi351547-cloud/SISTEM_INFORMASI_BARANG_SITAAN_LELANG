import db from '../../config/database.js';

const findUserByEmail = async (email) => {
  const [rows] = await db.execute(
    `SELECT u.id, u.role_id, u.nama_lengkap, u.email, u.password, u.no_hp, u.foto_profil, u.status, r.nama_role AS role
     FROM users u
     LEFT JOIN roles r ON u.role_id = r.id
     WHERE u.email = ?
     LIMIT 1`,
    [email],
  );
  return rows[0] || null;
};

const findUserById = async (id) => {
  const [rows] = await db.execute(
    `SELECT u.id, u.role_id, u.nama_lengkap, u.email, u.password, u.no_hp, u.foto_profil, u.status, r.nama_role AS role
     FROM users u
     LEFT JOIN roles r ON u.role_id = r.id
     WHERE u.id = ?
     LIMIT 1`,
    [id],
  );
  return rows[0] || null;
};

const findUserByNik = async (nik) => {
  if (!nik) {
    return null;
  }

  const [rows] = await db.execute(
    'SELECT u.* FROM users u INNER JOIN peserta_lelang p ON p.user_id = u.id WHERE p.nik = ?',
    [nik],
  );
  return rows[0] || null;
};

const getRoleIdByName = async (namaRole) => {
  const [rows] = await db.execute('SELECT id FROM roles WHERE nama_role = ? LIMIT 1', [namaRole]);
  return rows[0]?.id || null;
};

const createRole = async (namaRole) => {
  const [result] = await db.execute(
    'INSERT INTO roles (nama_role, created_at) VALUES (?, NOW())',
    [namaRole],
  );
  return result.insertId;
};

const getOrCreateRoleIdByName = async (namaRole) => {
  const existingId = await getRoleIdByName(namaRole);
  if (existingId) {
    return existingId;
  }
  return createRole(namaRole);
};

const createUser = async ({ role_id, nama_lengkap, email, password, no_hp, status }) => {
  const [result] = await db.execute(
    'INSERT INTO users (role_id, nama_lengkap, email, password, no_hp, status, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())',
    [role_id, nama_lengkap, email, password, no_hp, status],
  );
  return {
    id: result.insertId,
    role_id,
    nama_lengkap,
    email,
    no_hp,
    status,
  };
};

const createPeserta = async ({ user_id, nik, foto_ktp, status_verifikasi }) => {
  await db.execute(
    'INSERT INTO peserta_lelang (user_id, nik, foto_ktp, status_verifikasi, created_at) VALUES (?, ?, ?, ?, NOW())',
    [user_id, nik, foto_ktp, status_verifikasi],
  );
};

const updateUserProfile = async ({ id, nama_lengkap, no_hp, foto_profil }) => {
  const fields = [];
  const values = [];

  if (nama_lengkap !== undefined) {
    fields.push('nama_lengkap = ?');
    values.push(nama_lengkap);
  }

  if (no_hp !== undefined) {
    fields.push('no_hp = ?');
    values.push(no_hp);
  }

  if (foto_profil !== undefined) {
    fields.push('foto_profil = ?');
    values.push(foto_profil);
  }

  if (fields.length === 0) {
    return findUserById(id);
  }

  await db.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, [...values, id]);
  return findUserById(id);
};

const updateUserPassword = async (id, password) => {
  await db.execute('UPDATE users SET password = ? WHERE id = ?', [password, id]);
};

const updateLastLogin = async (userId) => {
  await db.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [userId]);
};

const insertActivityLog = async (userId, action, modul = 'Auth') => {
  await db.execute(
    'INSERT INTO activity_logs (user_id, modul, aksi, keterangan, created_at) VALUES (?, ?, ?, ?, NOW())',
    [userId, modul, action, null],
  );
};

export default {
  findUserByEmail,
  findUserById,
  findUserByNik,
  getRoleIdByName,
  getOrCreateRoleIdByName,
  createRole,
  createUser,
  createPeserta,
  updateUserProfile,
  updateUserPassword,
  updateLastLogin,
  insertActivityLog,
};
