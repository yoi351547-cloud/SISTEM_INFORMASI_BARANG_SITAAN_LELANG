import dashboardRepository from './dashboard.repository.js';

const getDashboardSummary = async () => {
  const [activeAuctions, totalItems, incomingPayments, totalTransactions, totalUsers] = await Promise.all([
    dashboardRepository.safeCount('jadwal_lelang', "WHERE status IN ('aktif')"),
    dashboardRepository.safeCount('barang_sitaan'),
    dashboardRepository.safeCount('pembayaran', "WHERE status IN ('menunggu', 'verifikasi')"),
    dashboardRepository.safeCount('pembayaran'),
    dashboardRepository.safeCount('users'),
  ]);

  const [newUsersLast7Days, newItemsLast7Days, newPaymentsLast7Days] = await Promise.all([
    dashboardRepository.safeCount('users', 'WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)'),
    dashboardRepository.safeCount('barang_sitaan', 'WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)'),
    dashboardRepository.safeCount('pembayaran', 'WHERE tanggal_bayar >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)'),
  ]);

  return {
    activeAuctions,
    totalItems,
    incomingPayments,
    totalTransactions,
    totalUsers,
    newUsersLast7Days,
    newItemsLast7Days,
    newPaymentsLast7Days,
    availableItems: totalItems,
    lastUpdated: new Date().toLocaleString('id-ID'),
  };
};

const getDashboardActivity = async () => {
  const logs = await dashboardRepository.getRecentActivityLogs();

  if (logs.length > 0) {
    return logs;
  }

  return [
    {
      activity: 'Dashboard siap, tetapi belum ada aktivitas log di database.',
      user: 'Sistem',
      created_at: new Date().toISOString(),
    },
  ];
};

export default {
  getDashboardSummary,
  getDashboardActivity,
};
