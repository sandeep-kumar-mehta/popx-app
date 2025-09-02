# PopX App - Educase India ReactJS Intern Assignment

## Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Screens](#screens)
4. [Technologies Used](#technologies-used)
5. [Installation](#installation)
6. [Project Structure](#project-structure)
7. [Component Details](#component-details)
8. [Tailwind CSS Configuration](#tailwind-css-configuration)
9. [Available Scripts](#available-scripts)
10. [Assignment Requirements](#assignment-requirements)

## Project Overview

A responsive React application with Tailwind CSS that implements a multi-screen landing page for PopX, created as part of the Educase India ReactJS intern assignment.

## Features

- **Welcome Screen**: Landing page with options to create account or login
- **Login Screen**: User authentication form
- **Signup Screen**: User registration with form validation
- **Profile Screen**: User account information and settings
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean and professional interface with Tailwind CSS

## Screens

1. **Welcome Screen**: Introduction with Create Account and Login options
2. **Login Screen**: Email and password authentication
3. **Signup Screen**: Complete registration form with:
   - Full Name
   - Phone Number
   - Email Address
   - Password
   - Company Name
   - Agency selection (Yes/No)
4. **Profile Screen**: Account settings and user information
5. **Create Account Screen** (within Signup flow)
6. **Account Settings Screen** (within Profile)

## Technologies Used

- React.js (v18.2.0)
- Tailwind CSS (v3.1.6)
- PostCSS
- Autoprefixer

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sandeepkrmehta/popx-app.git
   cd popx-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
popx-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Button.js
│   │   ├── InputField.js
│   │   ├── LoginScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── SignupScreen.js
│   │   └── WelcomeScreen.js
│   ├── App.js
│   ├── index.js
│   ├── index.css
│   └── App.css
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Component Details

### Button Component
A reusable button with variants:
- Primary (default)
- Secondary
- Danger

### InputField Component
A reusable form input with:
- Label support
- Validation states
- Consistent styling

### Screen Components
Each screen is a self-contained component with:
- Responsive layout
- Consistent styling
- Navigation handlers

## Tailwind CSS Configuration

The project uses Tailwind CSS for styling with a custom configuration:

```javascript
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Assignment Requirements

✅ **React.js with Functional Components and Hooks**
- useState for state management
- Custom reusable components
- Props drilling for data flow

✅ **Tailwind CSS for Styling**
- Responsive design
- Consistent UI patterns
- Modern styling approach

✅ **Professional Code Structure**
- Modular component architecture
- Clean and readable code
- Proper file organization
