import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import Button from '../../components/common/Button';

const companies = [
  { name: 'Cipla', license: 'LIC123', contact: '9876543210', email: 'info@cipla.com' },
  { name: 'GSK', license: 'LIC456', contact: '9123456780', email: 'contact@gsk.com' },
  { name: 'Sanofi', license: 'LIC789', contact: '9988776655', email: 'support@sanofi.com' }
];

const Companies = () => (
  <AdminLayout>
    <div className="bg-glass rounded-2xl p-8 shadow-glass mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Company Management</h2>
        <Button>Add Company</Button>
      </div>
      <table className="w-full text-left rounded-xl overflow-hidden">
        <thead>
          <tr className="bg-primary/10">
            <th className="p-3">Name</th>
            <th className="p-3">License No</th>
            <th className="p-3">Contact</th>
            <th className="p-3">Email</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c, i) => (
            <tr key={i} className="border-b last:border-b-0">
              <td className="p-3 font-semibold text-primary">{c.name}</td>
              <td className="p-3">{c.license}</td>
              <td className="p-3">{c.contact}</td>
              <td className="p-3">{c.email}</td>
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

export default Companies;
