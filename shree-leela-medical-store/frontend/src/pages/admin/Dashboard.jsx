import React from 'react';
import { FaRupeeSign, FaUserMd, FaUsers, FaCapsules, FaExclamationTriangle } from 'react-icons/fa';
import AdminLayout from '../../layouts/AdminLayout';
import Button from '../../components/common/Button';

const stats = [
  { label: "Today's Revenue", value: '₹12,800', icon: <FaRupeeSign className="text-primary text-2xl" /> },
  { label: 'Total Customers', value: '432', icon: <FaUsers className="text-primary text-2xl" /> },
  { label: 'Total Medicines', value: '209', icon: <FaCapsules className="text-primary text-2xl" /> },
  { label: 'Low Stock Medicines', value: '8', icon: <FaExclamationTriangle className="text-accent text-2xl" /> }
];

const recentOrders = [
  { id: '#1234', name: 'John Doe', date: 'Apr 25, 2024', total: '₹560', status: 'Order out', items: 3 },
  { id: '#239', name: 'Priya Patel', date: 'Apr 25, 2024', total: '₹390', status: 'Pending', items: 2 }
];

const pendingRequests = [
  { name: 'Aman Sharma', date: 'Apr 25, 2024', items: 3, status: 'Pending' }
];

const AdminDashboard = () => (
  <AdminLayout>
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-4">Welcome Admin</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <div key={i} className="bg-glass rounded-2xl p-4 flex flex-col items-center shadow-glass">
              {s.icon}
              <div className="text-2xl font-bold mt-2">{s.value}</div>
              <div className="text-gray-600 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="bg-glass rounded-2xl p-6 shadow-glass mb-8">
          <h3 className="font-semibold mb-2">Sales Analytics</h3>
          <div className="h-40 flex items-center justify-center text-gray-400">[Chart Placeholder]</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-glass rounded-2xl p-6 shadow-glass">
            <h4 className="font-semibold mb-2">Recent Orders</h4>
            <ul>
              {recentOrders.map((o, i) => (
                <li key={i} className="flex items-center justify-between py-2 border-b last:border-b-0">
                  <div>
                    <span className="font-bold">{o.id}</span> <span className="text-gray-600">{o.name}</span>
                  </div>
                  <div className="text-gray-500 text-xs">{o.date}</div>
                  <div className="text-primary font-semibold">{o.total}</div>
                  <Button className="!px-3 !py-1 !text-xs !rounded-md ml-2">{o.status}</Button>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-glass rounded-2xl p-6 shadow-glass">
            <h4 className="font-semibold mb-2">Pending Customer Requests</h4>
            <ul>
              {pendingRequests.map((r, i) => (
                <li key={i} className="flex items-center justify-between py-2 border-b last:border-b-0">
                  <div>
                    <span className="font-bold">{r.name}</span>
                  </div>
                  <div className="text-gray-500 text-xs">{r.date}</div>
                  <div className="text-accent font-semibold">{r.status}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
);

export default AdminDashboard;
