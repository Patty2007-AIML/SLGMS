import { db } from '../config/firebase.js';

// Create Customer Request
export const createCustomerRequest = async (requestData) => {
  // requestData: { customerId, items: [{ name, quantity, prescriptionUrl }], status, date, ... }
  const docRef = await db.collection('customer_requests').add({
    customerId: requestData.customerId,
    items: requestData.items,
    status: requestData.status || 'pending',
    date: requestData.date,
    prescriptionUrl: requestData.prescriptionUrl || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  return { id: docRef.id };
};

// Get Requests for Customer
export const getCustomerRequests = async (customerId) => {
  const snap = await db.collection('customer_requests').where('customerId', '==', customerId).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Get All Requests (admin)
export const getAllRequests = async () => {
  const snap = await db.collection('customer_requests').get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Update Request Status
export const updateRequestStatus = async (requestId, status) => {
  await db.collection('customer_requests').doc(requestId).update({ status, updatedAt: new Date().toISOString() });
  return { requestId, status };
};
