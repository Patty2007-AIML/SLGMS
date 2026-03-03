import { db } from '../config/firebase.js';

// Create Order
export const createOrder = async (orderData) => {
  // orderData: { customerId, date, items: [{ medicineId, quantity, price }], status, address, paymentMode, ... }
  const orderRef = await db.collection('orders').add({
    customerId: orderData.customerId,
    date: orderData.date,
    status: orderData.status || 'pending',
    address: orderData.address,
    paymentMode: orderData.paymentMode,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  const orderId = orderRef.id;
  // Add order items
  const batch = db.batch();
  orderData.items.forEach(item => {
    const itemRef = db.collection('order_items').doc();
    batch.set(itemRef, {
      orderId,
      medicineId: item.medicineId,
      quantity: item.quantity,
      price: item.price
    });
  });
  await batch.commit();
  return { orderId };
};

// Get Orders for Customer
export const getOrders = async (customerId) => {
  const snap = await db.collection('orders').where('customerId', '==', customerId).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Get Order Items
export const getOrderItems = async (orderId) => {
  const snap = await db.collection('order_items').where('orderId', '==', orderId).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Get Order with Items
export const getOrderWithItems = async (orderId) => {
  const orderSnap = await db.collection('orders').doc(orderId).get();
  if (!orderSnap.exists) throw new Error('Order not found');
  const order = orderSnap.data();
  const items = await getOrderItems(orderId);
  return { ...order, id: orderId, items };
};

// Update Order Status
export const updateOrderStatus = async (orderId, status) => {
  await db.collection('orders').doc(orderId).update({ status, updatedAt: new Date().toISOString() });
  return { orderId, status };
};
