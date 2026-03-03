import * as authService from '../services/auth.service.js';

export const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const result = await authService.adminLogin(email, password);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const userLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const result = await authService.userLogin(email, password);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const registerUser = async (req, res, next) => {
  try {
    const { email, password, name, contact, address } = req.body;
    if (!email || !password || !name) return res.status(400).json({ error: 'Missing required fields' });
    const user = await authService.registerUser({ email, password, name, contact, address });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};
