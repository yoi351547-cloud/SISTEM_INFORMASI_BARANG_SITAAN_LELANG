export const getPagination = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { offset, limit };
};

export const getPagingData = (data, page, limit) => ({
  total: data.length,
  page,
  limit,
  data,
});
