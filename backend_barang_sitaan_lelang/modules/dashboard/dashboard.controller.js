import dashboardService from './dashboard.service.js';

export const getSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getDashboardSummary();
    res.json({ success: true, summary });
  } catch (error) {
    next(error);
  }
};

export const getActivity = async (req, res, next) => {
  try {
    const activity = await dashboardService.getDashboardActivity();
    res.json({ success: true, activity });
  } catch (error) {
    next(error);
  }
};
