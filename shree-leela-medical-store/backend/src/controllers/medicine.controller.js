import * as medicineService from '../services/medicine.service.js';

export const addMedicine = async (req, res, next) => {
  try {
    const medicine = await medicineService.addMedicine(req.body);
    res.status(201).json(medicine);
  } catch (err) {
    next(err);
  }
};

export const updateMedicine = async (req, res, next) => {
  try {
    const { id } = req.params;
    const medicine = await medicineService.updateMedicine(id, req.body);
    res.status(200).json(medicine);
  } catch (err) {
    next(err);
  }
};

export const deleteMedicine = async (req, res, next) => {
  try {
    const { id } = req.params;
    await medicineService.deleteMedicine(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const getMedicines = async (req, res, next) => {
  try {
    const medicines = await medicineService.getMedicines(req.query);
    res.status(200).json(medicines);
  } catch (err) {
    next(err);
  }
};

export const getLowStockMedicines = async (req, res, next) => {
  try {
    const threshold = req.query.threshold ? parseInt(req.query.threshold, 10) : 10;
    const medicines = await medicineService.getLowStockMedicines(threshold);
    res.status(200).json(medicines);
  } catch (err) {
    next(err);
  }
};

export const getExpiringMedicines = async (req, res, next) => {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ error: 'Expiry date required' });
    const medicines = await medicineService.getExpiringMedicines(date);
    res.status(200).json(medicines);
  } catch (err) {
    next(err);
  }
};
