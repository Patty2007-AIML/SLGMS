import { db } from '../config/firebase.js';

// Add Medicine
export const addMedicine = async (medicineData) => {
  const docRef = await db.collection('medicines').add({
    ...medicineData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  return { id: docRef.id, ...medicineData };
};

// Update Medicine
export const updateMedicine = async (id, updateData) => {
  await db.collection('medicines').doc(id).update({
    ...updateData,
    updatedAt: new Date().toISOString()
  });
  return { id, ...updateData };
};

// Delete Medicine
export const deleteMedicine = async (id) => {
  await db.collection('medicines').doc(id).delete();
  return { id };
};

// Get Medicines (with optional filters)
export const getMedicines = async (filters = {}) => {
  let query = db.collection('medicines');
  if (filters.name) query = query.where('name', '>=', filters.name).where('name', '<=', filters.name + '\uf8ff');
  if (filters.companyId) query = query.where('companyId', '==', filters.companyId);
  if (filters.expiryAlert) query = query.where('expiryDate', '<=', filters.expiryAlert);
  if (filters.lowStock) query = query.where('inStockTotal', '<=', filters.lowStock);
  const snap = await query.get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Low Stock Detection
export const getLowStockMedicines = async (threshold = 10) => {
  const snap = await db.collection('medicines').where('inStockTotal', '<=', threshold).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Expiry Detection
export const getExpiringMedicines = async (date) => {
  const snap = await db.collection('medicines').where('expiryDate', '<=', date).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
