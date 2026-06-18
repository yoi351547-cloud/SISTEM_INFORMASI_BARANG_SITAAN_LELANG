import { useMemo } from 'react';

const usePagination = (items = [], page = 1, pageSize = 10) => {
  return useMemo(() => {
    const offset = (page - 1) * pageSize;
    const paginatedItems = items.slice(offset, offset + pageSize);
    return {
      page,
      pageSize,
      totalItems: items.length,
      totalPages: Math.ceil(items.length / pageSize),
      items: paginatedItems,
    };
  }, [items, page, pageSize]);
};

export default usePagination;
