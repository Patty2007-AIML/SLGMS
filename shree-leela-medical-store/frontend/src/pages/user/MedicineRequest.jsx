import React from 'react';
import UserLayout from '../../layouts/UserLayout';
import Button from '../../components/common/Button';

const MedicineRequest = () => (
  <UserLayout>
    <div className="max-w-xl mx-auto bg-glass rounded-2xl p-8 shadow-glass mt-8">
      <h2 className="text-2xl font-bold mb-6">Request Unavailable Medicine</h2>
      <form className="flex flex-col gap-4">
        <div>
          <label className="block mb-1 font-semibold">Medicine Name</label>
          <input className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-primary" placeholder="Enter medicine name" required />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Quantity</label>
          <input type="number" className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-primary" placeholder="Enter quantity" required />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Upload Prescription (optional)</label>
          <input type="file" className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-primary" />
        </div>
        <Button className="w-full mt-4">Submit Request</Button>
      </form>
    </div>
  </UserLayout>
);

export default MedicineRequest;
