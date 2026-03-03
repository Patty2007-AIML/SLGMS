import { db } from '../config/firebase.js';

// Sales Report: Filter by date/month, revenue charts, medicine-wise report
export const getSalesReport = async ({ startDate, endDate, medicineId }) => {
  let query = db.collection('bills');
  if (startDate) query = query.where('date', '>=', startDate);
  if (endDate) query = query.where('date', '<=', endDate);
  const billsSnap = await query.get();
  const bills = billsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  // Get all bill details for these bills
  const billIds = bills.map(b => b.id);
  let detailsQuery = db.collection('bill_details').where('billId', 'in', billIds.slice(0, 10)); // Firestore 'in' max 10
  if (medicineId) detailsQuery = detailsQuery.where('medicineId', '==', medicineId);
  const detailsSnap = await detailsQuery.get();
  const details = detailsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  // Revenue calculation
  let totalRevenue = 0;
  let medicineRevenue = 0;
  const medicineMap = {};
  details.forEach(d => {
    totalRevenue += d.price * d.quantity;
    if (!medicineMap[d.medicineId]) medicineMap[d.medicineId] = 0;
    medicineMap[d.medicineId] += d.price * d.quantity;
    if (medicineId && d.medicineId === medicineId) medicineRevenue += d.price * d.quantity;
  });

  return {
    totalRevenue,
    medicineRevenue,
    medicineMap,
    billsCount: bills.length,
    detailsCount: details.length
  };
};
