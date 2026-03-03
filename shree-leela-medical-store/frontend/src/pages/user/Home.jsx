import React from 'react';
import UserLayout from '../../layouts/UserLayout';
import Button from '../../components/common/Button';

const featured = [
  { name: 'Paracetamol', desc: 'Tablets 500mg', price: 30, img: '/assets/paracetamol.png' },
  { name: 'Augmentin 625 Duo', desc: '', price: 300, img: '/assets/augmentin.png' },
  { name: 'Allegra 120 mg', desc: '50 pcs', price: 60, img: '/assets/allegra.png' },
  { name: 'Crocin Advance', desc: '34 pcs', price: 25, img: '/assets/crocin.png' },
  { name: 'Grie', desc: 'Suppository', price: 30, img: '/assets/grie.png' }
];

const UserHome = () => (
  <UserLayout>
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-glass rounded-2xl p-8 shadow-glass">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Trusted Online Medical Store</h1>
          <p className="text-gray-600 mb-6">Order medicines online with ease and get them delivered to your doorstep. Providing quality health care at your convenience.</p>
          <div className="flex gap-4">
            <Button>Shop Now</Button>
            <Button className="bg-accent hover:bg-primary">Medicine Request</Button>
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <img src="/assets/hero-meds.png" alt="Medical Hero" className="w-72 md:w-96" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-glass rounded-2xl p-6 flex flex-col items-center shadow-glass">
          <div className="text-xl font-bold text-primary mb-2">25% Deals & Day</div>
          <div className="text-gray-600">Painkillers</div>
        </div>
        <div className="bg-glass rounded-2xl p-6 flex flex-col items-center shadow-glass">
          <div className="text-xl font-bold text-primary mb-2">Free Home Delivery</div>
          <div className="text-gray-600">On all orders</div>
        </div>
        <div className="bg-glass rounded-2xl p-6 flex flex-col items-center shadow-glass">
          <div className="text-xl font-bold text-primary mb-2">Upto 30% Off</div>
          <div className="text-gray-600">On All Orders</div>
        </div>
      </div>
      <div className="bg-glass rounded-2xl p-6 shadow-glass">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Popular Medicines</h2>
          <div className="flex gap-2">
            <input className="px-3 py-1 rounded-lg border border-gray-200 focus:outline-primary" placeholder="Search" />
            <Button className="!px-4 !py-1">Filter</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {featured.map((m, i) => (
            <div key={i} className="bg-white/80 rounded-xl p-4 flex flex-col items-center shadow-glass">
              <img src={m.img} alt={m.name} className="h-16 mb-2" />
              <div className="font-bold text-primary">{m.name}</div>
              <div className="text-gray-500 text-xs mb-1">{m.desc}</div>
              <div className="font-semibold">₹{m.price}</div>
              <Button className="mt-2 !px-4 !py-1 !text-xs">Add to Cart</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </UserLayout>
);

export default UserHome;
