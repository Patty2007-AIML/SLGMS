import * as orderService from '../services/order.service.js';

export const createOrder = async (req, res, next) => {
  try {
    const order = await orderService.createOrder(req.body);
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const { customerId } = req.query;
    if (!customerId) return res.status(400).json({ error: 'Customer ID required' });
    const orders = await orderService.getOrders(customerId);
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
};

export const getOrderWithItems = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const order = await orderService.getOrderWithItems(orderId);
    res.status(200).json(order);
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'Status required' });
    const result = await orderService.updateOrderStatus(orderId, status);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
