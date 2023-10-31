// RightBar.js
import React from 'react';
import '../assets/RightBar.css';

const RightBar = () => {
  return (
    <div className='right-bar'>
      <div className='chat'>
        <h3>Chat</h3>
        {/* Adicione aqui a lista de conversas ou mensagens */}
      </div>
      <div className='options'>
        <h3>Opções</h3>
        <ul>
          <li>Solicitações de seguir</li>
          {/* Adicione mais opções conforme necessário */}
        </ul>
      </div>
    </div>
  );
};

export default RightBar;
