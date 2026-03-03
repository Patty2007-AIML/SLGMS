import React from 'react';
import UserLayout from '../../layouts/UserLayout';
import Button from '../../components/common/Button';

const products = [
  { name: 'Paracetamol', desc: 'Tablets 500mg', price: 30, img: '/assets/paracetamol.png', company: 'Cipla' },
  { name: 'Augmentin 625 Duo', desc: '', price: 300, img: '/assets/augmentin.png', company: 'GSK' },
  { name: 'Allegra 120 mg', desc: '50 pcs', price: 60, img: '/assets/allegra.png', company: 'Sanofi' },
  { name: 'Crocin Advance', desc: '34 pcs', price: 25, img: '/assets/crocin.png', company: 'GSK' },
  { name: 'Grie', desc: 'Suppository', price: 30, img: '/assets/grie.png', company: 'Abbott' }
];

const Products = () => (
  <UserLayout>
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">All Medicines</h2>
        <div className="flex gap-2">
          <input className="px-3 py-1 rounded-lg border border-gray-200 focus:outline-primary" placeholder="Search" />
          <select className="px-3 py-1 rounded-lg border border-gray-200 focus:outline-primary">
            <option>All Companies</option>
            <option>Cipla</option>
            <option>GSK</option>
            <option>Sanofi</option>
            <option>Abbott</option>
          </select>
          <Button className="!px-4 !py-1">Filter</Button>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {products.map((m, i) => (
          <div key={i} className="bg-white/80 rounded-xl p-4 flex flex-col items-center shadow-glass">
            <img src={m.img} alt={m.name} className="h-16 mb-2" />
            <div className="font-bold text-primary">{m.name}</div>
            <div className="text-gray-500 text-xs mb-1">{m.desc}</div>
            <div className="text-gray-400 text-xs mb-1">{m.company}</div>
            <div className="font-semibold">₹{m.price}</div>
            <Button className="mt-2 !px-4 !py-1 !text-xs">Add to Cart</Button>
          </div>
        ))}
      </div>
    </div>
  </UserLayout>
);

export default Products;
