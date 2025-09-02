import React from 'react';
import InputField from './InputField';
import Button from './Button';

const SignupScreen = ({ formData, onInputChange, onAgencySelect, onNavigateToLogin, onNavigateToWelcome }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Create your PopX account
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <InputField
              label="Full Name"
              type="text"
              name="fullName"
              placeholder="Many Dex"
              value={formData.fullName}
              onChange={onInputChange}
              required
            />

            <InputField
              label="Phone number"
              type="tel"
              name="phoneNumber"
              placeholder="Many Dex"
              value={formData.phoneNumber}
              onChange={onInputChange}
              required
            />

            <InputField
              label="Email address"
              type="email"
              name="email"
              placeholder="Many Dex"
              value={formData.email}
              onChange={onInputChange}
              required
            />

            <InputField
              label="Password"
              type="password"
              name="password"
              placeholder="Many Dex"
              value={formData.password}
              onChange={onInputChange}
              required
            />

            <InputField
              label="Company name"
              type="text"
              name="companyName"
              placeholder="Many Dex"
              value={formData.companyName}
              onChange={onInputChange}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Are you an Agency?*
              </label>
              <div className="mt-2 flex space-x-4">
                <button
                  onClick={() => onAgencySelect(true)}
                  className={`px-4 py-2 rounded-md ${formData.isAgency === true ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                  Yes
                </button>
                <button
                  onClick={() => onAgencySelect(false)}
                  className={`px-4 py-2 rounded-md ${formData.isAgency === false ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                  No
                </button>
              </div>
            </div>

            <Button onClick={onNavigateToWelcome} fullWidth>
              Create Account
            </Button>
          </div>
        </div>
        
        <p className="mt-4 text-center text-sm text-gray-600">
          Already Registered?{' '}
          <button
            onClick={onNavigateToLogin}
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignupScreen;