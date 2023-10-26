import React, { useState } from 'react';
import LoginPanel from '../components/LoginForm';
import CreateAccountPanel from '../components/CreateAccountForm';
import '../styles/LoginPage.css';

const LoginPage: React.FC = () => {
  const [mostrarLogin, setMostrarLogin] = useState(true);

  const alternarComponente = () => {
    setMostrarLogin(!mostrarLogin);
  };


  return (
    <div className='login-container'>
      <img
        className='background-image'
        src='./manhattan.jpg'
        alt='place'
      />
      <div className='centered-text'>
        <h1 style={{ marginTop: '100px' }}>Street</h1>
        <h1 style={{ marginBottom: '100px' }}>Seekr</h1>
      </div>
      <div className='login-box'>
        {mostrarLogin ? (
          <LoginPanel alternarComponente={alternarComponente} />
        ) : (
          <CreateAccountPanel alternarComponente={alternarComponente} />
        )}
      </div>
    </div>
  );
};

export default LoginPage;
