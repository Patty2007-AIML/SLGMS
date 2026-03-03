import React from 'react';
import UserLayout from '../../layouts/UserLayout';
import Button from '../../components/common/Button';

const orders = [
  { id: '#1234', date: 'Apr 25, 2024', total: '₹560', status: 'Delivered', items: 3 },
  { id: '#239', date: 'Apr 25, 2024', total: '₹390', status: 'Pending', items: 2 }
];

const UserDashboard = () => (
  <UserLayout>
    <div className="max-w-3xl mx-auto bg-glass rounded-2xl p-8 shadow-glass mt-8">
      <h2 className="text-2xl font-bold mb-6">Order History</h2>
      <ul>
        {orders.map((o, i) => (
          <li key={i} className="flex items-center justify-between py-3 border-b last:border-b-0">
            <div>
              <span className="font-bold">{o.id}</span> <span className="text-gray-600">{o.date}</span>
            </div>
            <div className="text-primary font-semibold">{o.total}</div>
            <div className="text-gray-500 text-xs">{o.status}</div>
            <Button className="!px-3 !py-1 !text-xs ml-2">Download Invoice</Button>
          </li>
        ))}
      </ul>
    </div>
  </UserLayout>
);

export default UserDashboard;
