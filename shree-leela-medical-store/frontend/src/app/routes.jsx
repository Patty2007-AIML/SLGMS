import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Dashboard from '../pages/admin/Dashboard';
import Medicines from '../pages/admin/Medicines';
import Companies from '../pages/admin/Companies';
import Employees from '../pages/admin/Employees';
import Billing from '../pages/admin/Billing';
import UserHome from '../pages/user/Home';
import Products from '../pages/user/Products';
import Cart from '../pages/user/Cart';
import Checkout from '../pages/user/Checkout';
import UserDashboard from '../pages/user/Dashboard';
import MedicineRequest from '../pages/user/MedicineRequest';
import Profile from '../pages/user/Profile';

const AppRoutes = () => (
  <Routes>
    <Route path="/admin" element={<Dashboard />} />
    <Route path="/admin/medicines" element={<Medicines />} />
    <Route path="/admin/companies" element={<Companies />} />
    <Route path="/admin/employees" element={<Employees />} />
    <Route path="/admin/billing" element={<Billing />} />
      <Route path="/admin/reports" element={<AdminLayout><Reports /></AdminLayout>} />
      <Route path="/admin/customer-requests" element={<AdminLayout><CustomerRequests /></AdminLayout>} />
      <Route path="/admin/settings" element={<AdminLayout><Settings /></AdminLayout>} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/logout" element={<AdminLogout />} />
      <Route path="/admin/payment" element={<AdminLayout><PaymentManagement /></AdminLayout>} />
    <Route path="/" element={<UserHome />} />
    <Route path="/products" element={<Products />} />
    {/* Add other user routes here */}
    <Route path="/cart" element={<Cart />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/dashboard" element={<UserDashboard />} />
    <Route path="/medicine-request" element={<MedicineRequest />} />
    <Route path="/profile" element={<Profile />} />
  </Routes>
);

export default AppRoutes;
