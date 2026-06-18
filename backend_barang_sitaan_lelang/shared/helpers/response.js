export const successResponse = (data, message = 'Berhasil') => ({
  success: true,
  message,
  ...data,
});

export const errorResponse = (message = 'Terjadi kesalahan', status = 500) => ({
  success: false,
  message,
  status,
});
