import React from 'react';
import Button from './Button';

const WelcomeScreen = ({ onNavigateToProfile, onNavigateToLogin, onNavigateToSignup }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="text-center text-3xl font-extrabold text-gray-900 mb-4">
            Welcome to PopX
          </h2>
          <p className="text-center text-sm text-gray-600 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          
          <div className="space-y-4">
            <Button onClick={onNavigateToSignup} fullWidth>
              Create Account
            </Button>
            
            <Button onClick={onNavigateToLogin} variant="secondary" fullWidth>
              Already Registered? Login
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;