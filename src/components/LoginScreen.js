import React from 'react';
import InputField from './InputField';
import Button from './Button';

const LoginScreen = ({ formData, onInputChange, onNavigateToSignup, onNavigateToProfile, onNavigateToWelcome }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Signin to your PopX account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <InputField
              label="Email Address"
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={onInputChange}
            />

            <InputField
              label="Password"
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={onInputChange}
            />

            <Button onClick={onNavigateToProfile} fullWidth>
              Login
            </Button>
          </div>
        </div>
        
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <button
            onClick={onNavigateToSignup}
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Sign up
          </button>
        </p>
        
        <p className="mt-2 text-center text-sm text-gray-600">
          <button
            onClick={onNavigateToWelcome}
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Back to Welcome
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;