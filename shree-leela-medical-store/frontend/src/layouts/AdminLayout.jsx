import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const AdminLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen bg-gradient-to-br from-cyan-100 to-blue-200">
    <Navbar />
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8">
      {children}
    </main>
    <Footer />
  </div>
);

export default AdminLayout;
