import React, { useState } from 'react';
import '../assets/styles/LeftBar.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faHome, faUser, faSignOutAlt, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import SearchPopup from './FeedPopups/SearchPopup';

interface LeftBarProps {
  scrollToTop: () => void;
}

const LeftBar = ({ scrollToTop }: LeftBarProps) => { // Corrigido o erro aqui
  const [isPopupVisible, setPopupVisible] = useState(false);

  const togglePopup = () => {
    setPopupVisible(!isPopupVisible);
  };

  const handleGoToHome = () => {
    scrollToTop(); // Corrigido o erro aqui
  };
  
  return (
    <div className='left-bar'>
      <img src='https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?cs=srgb&dl=pexels-pixabay-220453.jpg&fm=jpg' alt='Profile' className='profile-pic' />
      <div className='account-info'>
        <h3>Jair Xandão</h3>
        <p>@jairrosario</p>
      </div>
      <div className='buttons'>
        <button onClick={handleGoToHome}>
          <FontAwesomeIcon className="button-icon" icon={faHome} size="lg" />
          <span className="button-label">Início</span>
        </button>
        <hr />
        <button onClick={togglePopup}>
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
      
      {isPopupVisible && <SearchPopup togglePopup={togglePopup} />}
    </div>
  );
};

export default LeftBar;
