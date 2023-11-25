import React, { useState, useEffect } from 'react';
import LoginPanel from '../components/Login/LoginForm';
import CreateAccountPanel from '../components/Login/CreateAccountForm';
import '../assets/styles/LoginPage.css';

const images = ['./manhattan.jpg', './tokyo.jpg', './rio-de-janeiro.jpg', 
'./copenhague.jpg', './sidney.jpg', './cape-town.jpg', './antartica.jpg'];

const getRandomImage = () => {
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
};

const LoginPage: React.FC = () => {
  const [mostrarLogin, setMostrarLogin] = useState(true);
  const [backgroundImage, setBackgroundImage] = useState(getRandomImage());

  const alternarComponente = () => {
    setMostrarLogin(!mostrarLogin);
  };

  useEffect(() => {
    // Altera a imagem de fundo a cada recarregamento
    setBackgroundImage(getRandomImage());
  }, []);

  return (
    <div className='login-container'>
      <img
        className='background-image'
        src={backgroundImage}
        alt='place'
      />
      <div className='centered-text'>
        <h1 style={{ marginTop: '100px' }}>Street</h1>
        <h1 style={{ marginBottom: '100px' }}>Seekr</h1>
      </div>
      <div className='login-box'>
        <LoginPanel alternarComponente={alternarComponente} />
        {mostrarLogin ? (
          null
        ) : (
          <CreateAccountPanel alternarComponente={alternarComponente} />
        )}
      </div>
    </div>
  );
};

export default LoginPage;
