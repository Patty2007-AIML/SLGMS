import { db } from '../config/firebase.js';

// Create Bill
export const createBill = async (billData) => {
  // billData: { customerId, date, items: [{ medicineId, quantity, price }], ... }
  const billRef = await db.collection('bills').add({
    customerId: billData.customerId,
    date: billData.date,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  const billId = billRef.id;
  // Add bill details
  const batch = db.batch();
  billData.items.forEach(item => {
    const detailRef = db.collection('bill_details').doc();
    batch.set(detailRef, {
      billId,
      medicineId: item.medicineId,
      quantity: item.quantity,
      price: item.price
    });
  });
  await batch.commit();
  return { billId };
};

// Get Bill Details
export const getBillDetails = async (billId) => {
  const snap = await db.collection('bill_details').where('billId', '==', billId).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Generate Invoice (PDF generation logic to be implemented in invoice.service.js)
// This service only returns bill and details data
export const getBillWithDetails = async (billId) => {
  const billSnap = await db.collection('bills').doc(billId).get();
  if (!billSnap.exists) throw new Error('Bill not found');
  const bill = billSnap.data();
  const details = await getBillDetails(billId);
  return { ...bill, id: billId, details };
};
