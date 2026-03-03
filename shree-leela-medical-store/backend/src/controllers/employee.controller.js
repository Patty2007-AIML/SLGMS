import * as employeeService from '../services/employee.service.js';

export const addEmployee = async (req, res, next) => {
  try {
    const employee = await employeeService.addEmployee(req.body);
    res.status(201).json(employee);
  } catch (err) {
    next(err);
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const employee = await employeeService.updateEmployee(id, req.body);
    res.status(200).json(employee);
  } catch (err) {
    next(err);
  }
};

export const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    await employeeService.deleteEmployee(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const getEmployees = async (req, res, next) => {
  try {
    const employees = await employeeService.getEmployees(req.query);
    res.status(200).json(employees);
  } catch (err) {
    next(err);
  }
};

export const addSalary = async (req, res, next) => {
  try {
    const salary = await employeeService.addSalary(req.body);
    res.status(201).json(salary);
  } catch (err) {
    next(err);
  }
};

export const getSalaries = async (req, res, next) => {
  try {
    const { employeeId } = req.params;
    const salaries = await employeeService.getSalaries(employeeId);
    res.status(200).json(salaries);
  } catch (err) {
    next(err);
  }
};
