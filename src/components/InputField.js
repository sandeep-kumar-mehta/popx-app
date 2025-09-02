import React from 'react';

const InputField = ({ label, type, name, placeholder, value, onChange, required = false }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">
        {label}{required && '*'}
      </label>
      <div className="mt-1">
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default InputField;