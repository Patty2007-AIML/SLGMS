import React from 'react';

const Button = ({ children, className = '', ...props }) => (
  <button
    className={`px-6 py-2 rounded-lg bg-primary text-white font-semibold shadow-glass hover:bg-accent transition-all duration-200 ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
