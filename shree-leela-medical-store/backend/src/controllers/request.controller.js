import * as requestService from '../services/request.service.js';

export const createCustomerRequest = async (req, res, next) => {
  try {
    const request = await requestService.createCustomerRequest(req.body);
    res.status(201).json(request);
  } catch (err) {
    next(err);
  }
};

export const getCustomerRequests = async (req, res, next) => {
  try {
    const { customerId } = req.query;
    if (!customerId) return res.status(400).json({ error: 'Customer ID required' });
    const requests = await requestService.getCustomerRequests(customerId);
    res.status(200).json(requests);
  } catch (err) {
    next(err);
  }
};

export const getAllRequests = async (req, res, next) => {
  try {
    const requests = await requestService.getAllRequests();
    res.status(200).json(requests);
  } catch (err) {
    next(err);
  }
};

export const updateRequestStatus = async (req, res, next) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'Status required' });
    const result = await requestService.updateRequestStatus(requestId, status);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
