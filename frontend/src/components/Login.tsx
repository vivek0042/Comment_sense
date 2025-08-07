import React, { useState } from 'react';

const Login: React.FC = () => {
  return (
    <div className="login-container">
      <h1>Instagram Comment Analysis</h1>
      <button 
        className="login-button"
        onClick={() => window.location.href = 'http://localhost:3001/auth/instagram'}
      >
        Login with Instagram
      </button>
    </div>
  );
};

export default Login;
