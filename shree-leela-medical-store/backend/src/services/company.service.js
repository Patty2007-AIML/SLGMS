import { db } from '../config/firebase.js';

// Add Company
export const addCompany = async (companyData) => {
  const docRef = await db.collection('companies').add({
    ...companyData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  return { id: docRef.id, ...companyData };
};

// Update Company
export const updateCompany = async (id, updateData) => {
  await db.collection('companies').doc(id).update({
    ...updateData,
    updatedAt: new Date().toISOString()
  });
  return { id, ...updateData };
};

// Delete Company
export const deleteCompany = async (id) => {
  await db.collection('companies').doc(id).delete();
  return { id };
};

// Get Companies (with optional filters)
export const getCompanies = async (filters = {}) => {
  let query = db.collection('companies');
  if (filters.name) query = query.where('name', '>=', filters.name).where('name', '<=', filters.name + '\uf8ff');
  if (filters.licenseNo) query = query.where('licenseNo', '==', filters.licenseNo);
  const snap = await query.get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
