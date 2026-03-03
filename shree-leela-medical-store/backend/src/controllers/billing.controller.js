import * as billingService from '../services/billing.service.js';

export const createBill = async (req, res, next) => {
  try {
    const bill = await billingService.createBill(req.body);
    res.status(201).json(bill);
  } catch (err) {
    next(err);
  }
};

export const getBillDetails = async (req, res, next) => {
  try {
    const { billId } = req.params;
    const details = await billingService.getBillDetails(billId);
    res.status(200).json(details);
  } catch (err) {
    next(err);
  }
};

export const getBillWithDetails = async (req, res, next) => {
  try {
    const { billId } = req.params;
    const bill = await billingService.getBillWithDetails(billId);
    res.status(200).json(bill);
  } catch (err) {
    next(err);
  }
};
