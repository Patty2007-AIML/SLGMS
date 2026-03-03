import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import Button from '../../components/common/Button';

const medicines = [
  { name: 'Paracetamol', type: 'Tablet', stock: 30, expiry: '2026-12-31', company: 'Cipla' },
  { name: 'Augmentin 625 Duo', type: 'Tablet', stock: 10, expiry: '2025-10-15', company: 'GSK' },
  { name: 'Allegra 120 mg', type: 'Tablet', stock: 5, expiry: '2026-05-01', company: 'Sanofi' }
];

const Medicines = () => (
  <AdminLayout>
    <div className="bg-glass rounded-2xl p-8 shadow-glass mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Medicine Management</h2>
        <Button>Add Medicine</Button>
      </div>
      <table className="w-full text-left rounded-xl overflow-hidden">
        <thead>
          <tr className="bg-primary/10">
            <th className="p-3">Name</th>
            <th className="p-3">Type</th>
            <th className="p-3">Company</th>
            <th className="p-3">Stock</th>
            <th className="p-3">Expiry</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((m, i) => (
            <tr key={i} className="border-b last:border-b-0">
              <td className="p-3 font-semibold text-primary">{m.name}</td>
              <td className="p-3">{m.type}</td>
              <td className="p-3">{m.company}</td>
              <td className="p-3">{m.stock}</td>
              <td className="p-3">{m.expiry}</td>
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

export default Medicines;
