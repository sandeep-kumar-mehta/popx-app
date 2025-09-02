import React from 'react';
import Button from './Button';

const ProfileScreen = ({ onNavigateToLogin }) => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">
          Account Settings
        </h2>
        
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                <span className="text-indigo-800 font-bold">MD</span>
              </div>
              <div className="ml-4">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  Many Dex
                </h3>
                <p className="text-sm text-gray-500">
                  Harry@Gmail.Com
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200">
            <div className="px-4 py-5 sm:p-6">
              <p className="text-gray-700">
                Lorem ipsum Dolor Sit Amet, Consectetur Sislipscing elit. Sed diam Horummy Etrusque Tempur Buttunt Ut Laborer El Dolores Magna Altayum Etat. Sed diam.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 flex justify-end">
          <Button onClick={onNavigateToLogin} variant="secondary">
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;