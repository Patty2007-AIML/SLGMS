import * as reportService from '../services/report.service.js';

export const getSalesReport = async (req, res, next) => {
  try {
    const { startDate, endDate, medicineId } = req.query;
    const report = await reportService.getSalesReport({ startDate, endDate, medicineId });
    res.status(200).json(report);
  } catch (err) {
    next(err);
  }
};
