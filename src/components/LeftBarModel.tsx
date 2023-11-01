import React from 'react';
import '../assets/LeftBar.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faHome, faUser, faSignOutAlt, faCircleInfo } from '@fortawesome/free-solid-svg-icons';

const LeftBar = () => {
  return (
    <div className='left-bar'>
      <img src='https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?cs=srgb&dl=pexels-pixabay-220453.jpg&fm=jpg' alt='Profile' className='profile-pic' />
      <div className='account-info'>
        <h3>Jair Xandão</h3>
        <p>@jairrosario</p>
      </div>
      <div className='buttons'>
        <button>
          <FontAwesomeIcon className="button-icon" icon={faHome} size="lg" />
          <span className="button-label">Página Inicial</span>
        </button>
        <hr />
        <button>
          <FontAwesomeIcon className="button-icon" icon={faSearch} size="lg" />
          <span className="button-label">Pesquisar</span>
        </button>
        <hr />
        <button>
          <FontAwesomeIcon className="button-icon" icon={faUser} size="lg" />
          <span className="button-label">Meu Perfil</span>
        </button>
        <hr />
        <button>
        <FontAwesomeIcon className="button-icon" icon={faCircleInfo} size="lg" />
          <span className="button-label">Suporte</span>
        </button>
        <hr />
        <button>
          <FontAwesomeIcon className="button-icon" icon={faSignOutAlt} size="lg" />
          <span className="button-label">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default LeftBar;
