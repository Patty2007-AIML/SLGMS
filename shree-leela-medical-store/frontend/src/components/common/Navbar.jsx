import React from 'react';

const Navbar = () => (
  <nav className="w-full flex items-center justify-between px-8 py-4 bg-glass shadow-glass rounded-b-2xl backdrop-blur-md z-50">
    <div className="flex items-center gap-2">
      <img src="/assets/logo.png" alt="Shree Leela Logo" className="h-10" />
      <span className="text-2xl font-bold text-primary">Shree Leela General<br /><span className="text-accent text-base font-normal">Medical Stores</span></span>
    </div>
    <div className="flex gap-6 items-center">
      <a href="/" className="font-medium text-gray-700 hover:text-primary">Home</a>
      <a href="/shop" className="font-medium text-gray-700 hover:text-primary">Shop</a>
      <a href="/offers" className="font-medium text-gray-700 hover:text-primary">Offers</a>
      <a href="/contact" className="font-medium text-gray-700 hover:text-primary">Contact</a>
      <a href="/login" className="font-medium text-gray-700 hover:text-primary">Login</a>
      <button className="relative">
        <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4" /><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /></svg>
        <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full px-1.5">2</span>
      </button>
    </div>
  </nav>
);

export default Navbar;
