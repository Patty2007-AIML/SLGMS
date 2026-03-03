import React from 'react';

const Footer = () => (
  <footer className="w-full bg-glass shadow-glass rounded-t-2xl backdrop-blur-md px-8 py-4 flex flex-col md:flex-row items-center justify-between mt-12 z-50">
    <div className="flex items-center gap-2">
      <img src="/assets/logo.png" alt="Shree Leela Logo" className="h-8" />
      <span className="text-lg font-bold text-primary">Shree Leela General Medical Stores</span>
    </div>
    <div className="text-gray-600 text-sm mt-2 md:mt-0">© {new Date().getFullYear()} All rights reserved.</div>
  </footer>
);

export default Footer;
