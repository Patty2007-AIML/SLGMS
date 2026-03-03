import React from 'react';
import UserLayout from '../../layouts/UserLayout';
import Button from '../../components/common/Button';

const Checkout = () => (
  <UserLayout>
    <div className="max-w-2xl mx-auto bg-glass rounded-2xl p-8 shadow-glass mt-8">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>
      <form className="flex flex-col gap-4">
        <div>
          <label className="block mb-1 font-semibold">Delivery Address</label>
          <textarea className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-primary" rows="3" placeholder="Enter your address" required></textarea>
        </div>
        <div>
          <label className="block mb-1 font-semibold">Payment Method</label>
          <select className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-primary">
            <option>Razorpay</option>
            <option>Cash on Delivery</option>
          </select>
        </div>
        <Button className="w-full mt-4">Place Order</Button>
      </form>
    </div>
  </UserLayout>
);

export default Checkout;
