// RightBar.js
import React from 'react';
import '../assets/styles/RightBar.css';
import FollowerBoxModel from './FollowerBox';

const RightBar = () => {

  const followRequests = [
    'Usuário 1 solicitou seguir você',
    'Usuário 2 solicitou seguir você',
    // Adicione mais solicitações conforme necessário
  ];

  return (
    <div className='right-bar'>
      <div className='follow'>
        <h3 className='box-title'>Solicitações para seguir</h3>
        <ul>
          {followRequests.map((request, index) => (
            <li key={index} className="follow-request">
              {request}
              <button className="accept-button">Aceitar</button>
              <button className="reject-button">Rejeitar</button>
            </li>
          ))}
        </ul>
      </div>
      <hr />
      <h3 className='box-title'>Chat</h3>
      <div className='chat'>
        <ul className='chat-people'>
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
            <FollowerBoxModel name={'Maria Joaquina'} username={'joaquinas19'} userpicUrl={'https://i.pinimg.com/474x/71/8a/af/718aafc373ec9e39756612d489b3e4f2.jpg'} />
        </ul>
      </div>
    </div>
  );
};

export default RightBar;
