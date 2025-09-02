import React from 'react';

const Button = ({ children, onClick, variant = 'primary', fullWidth = false, type = 'button' }) => {
  const baseClasses = 'flex justify-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500';
  const variants = {
    primary: 'border-transparent text-white bg-indigo-600 hover:bg-indigo-700',
    secondary: 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50',
    danger: 'border-transparent text-white bg-red-600 hover:bg-red-700'
  };
  const widthClass = fullWidth ? 'w-full' : '';
  
  return (
    <button
      type={type}
      className={`${baseClasses} ${variants[variant]} ${widthClass}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;