import React from 'react';
import LoginPanel from '../components/LoginForm';
import { ClassNames } from '@emotion/react';

const LoginPage: React.FC = () => {
  return (
    <div className='login-container'>
      <img
        className='background-image'
        //src='https://sqquimica.com/wp-content/uploads/2023/02/antipichacao.jpg'
        src='./streetseekr-folder.png'
        alt='Street'
      />
      <div className='login-box'>
        <LoginPanel />
      </div>
    </div>
  );
};

export default LoginPage;