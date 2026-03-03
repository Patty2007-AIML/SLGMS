import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import Button from '../../components/common/Button';

const employees = [
  { name: 'Rahul Mehta', role: 'Pharmacist', contact: '9876543210', joining: '2023-01-10', address: 'Mumbai' },
  { name: 'Priya Singh', role: 'Cashier', contact: '9123456780', joining: '2024-02-15', address: 'Pune' }
];

const Employees = () => (
  <AdminLayout>
    <div className="bg-glass rounded-2xl p-8 shadow-glass mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Employee Management</h2>
        <Button>Add Employee</Button>
      </div>
      <table className="w-full text-left rounded-xl overflow-hidden">
        <thead>
          <tr className="bg-primary/10">
            <th className="p-3">Name</th>
            <th className="p-3">Role</th>
            <th className="p-3">Contact</th>
            <th className="p-3">Joining Date</th>
            <th className="p-3">Address</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e, i) => (
            <tr key={i} className="border-b last:border-b-0">
              <td className="p-3 font-semibold text-primary">{e.name}</td>
              <td className="p-3">{e.role}</td>
              <td className="p-3">{e.contact}</td>
              <td className="p-3">{e.joining}</td>
              <td className="p-3">{e.address}</td>
              <td className="p-3 flex gap-2">
                <Button className="!px-3 !py-1 !text-xs">Edit</Button>
                <Button className="!px-3 !py-1 !text-xs bg-accent hover:bg-primary">Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </AdminLayout>
);

export default Employees;
