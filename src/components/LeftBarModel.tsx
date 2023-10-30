import React from 'react';
import '../assets/LeftBar.css';
import mobile1 from '../assets/mobile1inverse.png';

const LeftBar = () => {
  return (
    <div className='sidebar'>
      <img src={mobile1} alt='App Icon' className='app-icon' />
      <div className='account-info'>
        <h3>Nome da Conta</h3>
        <p>Versão do App: 1.0</p>
        {/* Adicione outras informações da conta aqui */}
      </div>
    </div>
  );
};

export default LeftBar;
