import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { auth, db } from '../config/firebase.js';
import config from '../constants/config.js';

const generateToken = (user, role) => {
  return jwt.sign({ uid: user.uid, role }, config.jwtSecret, { expiresIn: '7d' });
};

export const adminLogin = async (email, password) => {
  // Find admin in Firestore
  const adminSnap = await db.collection('admins').where('email', '==', email).limit(1).get();
  if (adminSnap.empty) throw new Error('Invalid credentials');
  const admin = adminSnap.docs[0].data();
  // Compare password
  const match = await bcrypt.compare(password, admin.passwordHash);
  if (!match) throw new Error('Invalid credentials');
  // Generate JWT
  const token = generateToken({ uid: adminSnap.docs[0].id }, 'admin');
  return { token, admin: { ...admin, id: adminSnap.docs[0].id } };
};

export const userLogin = async (email, password) => {
  // Find user in Firestore
  const userSnap = await db.collection('customers').where('email', '==', email).limit(1).get();
  if (userSnap.empty) throw new Error('Invalid credentials');
  const user = userSnap.docs[0].data();
  // Compare password
  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) throw new Error('Invalid credentials');
  // Generate JWT
  const token = generateToken({ uid: userSnap.docs[0].id }, 'user');
  return { token, user: { ...user, id: userSnap.docs[0].id } };
};

export const registerUser = async (userData) => {
  // Check if email exists
  const userSnap = await db.collection('customers').where('email', '==', userData.email).limit(1).get();
  if (!userSnap.empty) throw new Error('Email already registered');
  // Hash password
  const passwordHash = await bcrypt.hash(userData.password, 10);
  const newUser = {
    ...userData,
    passwordHash,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  delete newUser.password;
  const docRef = await db.collection('customers').add(newUser);
  return { id: docRef.id, ...newUser };
};
