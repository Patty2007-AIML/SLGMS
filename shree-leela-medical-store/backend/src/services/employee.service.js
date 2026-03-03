import { db } from '../config/firebase.js';

// Add Employee
export const addEmployee = async (employeeData) => {
  const docRef = await db.collection('employees').add({
    ...employeeData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  return { id: docRef.id, ...employeeData };
};

// Update Employee
export const updateEmployee = async (id, updateData) => {
  await db.collection('employees').doc(id).update({
    ...updateData,
    updatedAt: new Date().toISOString()
  });
  return { id, ...updateData };
};

// Delete Employee
export const deleteEmployee = async (id) => {
  await db.collection('employees').doc(id).delete();
  return { id };
};

// Get Employees (with optional filters)
export const getEmployees = async (filters = {}) => {
  let query = db.collection('employees');
  if (filters.role) query = query.where('role', '==', filters.role);
  if (filters.name) query = query.where('name', '>=', filters.name).where('name', '<=', filters.name + '\uf8ff');
  const snap = await query.get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Add Salary
export const addSalary = async (salaryData) => {
  const docRef = await db.collection('employee_salaries').add({
    ...salaryData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  return { id: docRef.id, ...salaryData };
};

// Get Salaries for Employee
export const getSalaries = async (employeeId) => {
  const snap = await db.collection('employee_salaries').where('employeeId', '==', employeeId).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
