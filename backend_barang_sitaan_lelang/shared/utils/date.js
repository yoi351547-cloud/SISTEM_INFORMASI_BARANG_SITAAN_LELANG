export const formatDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return date.toISOString().split('T')[0];
};
