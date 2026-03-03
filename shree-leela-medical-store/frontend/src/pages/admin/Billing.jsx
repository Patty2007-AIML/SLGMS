import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import Button from '../../components/common/Button';

const bills = [
  { id: '#B1001', customer: 'John Doe', date: '2024-04-25', total: '₹560' },
  { id: '#B1002', customer: 'Priya Patel', date: '2024-04-25', total: '₹390' }
];

const Billing = () => (
  <AdminLayout>
    <div className="bg-glass rounded-2xl p-8 shadow-glass mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Billing</h2>
        <Button>Create Bill</Button>
      </div>
      <table className="w-full text-left rounded-xl overflow-hidden">
        <thead>
          <tr className="bg-primary/10">
            <th className="p-3">Bill ID</th>
            <th className="p-3">Customer</th>
            <th className="p-3">Date</th>
            <th className="p-3">Total</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((b, i) => (
            <tr key={i} className="border-b last:border-b-0">
              <td className="p-3 font-semibold text-primary">{b.id}</td>
              <td className="p-3">{b.customer}</td>
              <td className="p-3">{b.date}</td>
              <td className="p-3">{b.total}</td>
              <td className="p-3 flex gap-2">
                <Button className="!px-3 !py-1 !text-xs">View</Button>
                <Button className="!px-3 !py-1 !text-xs bg-accent hover:bg-primary">Download</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </AdminLayout>
);

export default Billing;
