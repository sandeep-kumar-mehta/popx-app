import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import ProfileScreen from './components/ProfileScreen';
import WelcomeScreen from './components/WelcomeScreen';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('welcome'); // Start with welcome screen
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phoneNumber: '',
    companyName: '',
    isAgency: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAgencySelect = (value) => {
    setFormData(prev => ({
      ...prev,
      isAgency: value
    }));
  };

  const screens = {
    login: (
      <LoginScreen 
        formData={formData}
        onInputChange={handleInputChange}
        onNavigateToSignup={() => setCurrentScreen('signup')}
        onNavigateToProfile={() => setCurrentScreen('profile')}
        onNavigateToWelcome={() => setCurrentScreen('welcome')}
      />
    ),
    signup: (
      <SignupScreen 
        formData={formData}
        onInputChange={handleInputChange}
        onAgencySelect={handleAgencySelect}
        onNavigateToLogin={() => setCurrentScreen('login')}
        onNavigateToWelcome={() => setCurrentScreen('welcome')}
        onNavigateToProfile={() => setCurrentScreen('profile')}
      />
    ),
    profile: (
      <ProfileScreen 
        onNavigateToLogin={() => setCurrentScreen('login')}
        onNavigateToWelcome={() => setCurrentScreen('welcome')}
      />
    ),
    welcome: (
      <WelcomeScreen 
        onNavigateToProfile={() => setCurrentScreen('profile')}
        onNavigateToLogin={() => setCurrentScreen('login')}
        onNavigateToSignup={() => setCurrentScreen('signup')}
      />
    )
  };

  return (
    <div className="App">
      {screens[currentScreen] || screens.welcome}
    </div>
  );
};

export default App;