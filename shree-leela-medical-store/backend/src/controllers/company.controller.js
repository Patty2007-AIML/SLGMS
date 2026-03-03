import * as companyService from '../services/company.service.js';

export const addCompany = async (req, res, next) => {
  try {
    const company = await companyService.addCompany(req.body);
    res.status(201).json(company);
  } catch (err) {
    next(err);
  }
};

export const updateCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    const company = await companyService.updateCompany(id, req.body);
    res.status(200).json(company);
  } catch (err) {
    next(err);
  }
};

export const deleteCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    await companyService.deleteCompany(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const getCompanies = async (req, res, next) => {
  try {
    const companies = await companyService.getCompanies(req.query);
    res.status(200).json(companies);
  } catch (err) {
    next(err);
  }
};
