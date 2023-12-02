import React, { useState } from 'react';
import '../assets/styles/LeftBar.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faHome, faUser, faSignOutAlt, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import SearchPopup from './FeedPopups/SearchPopup';
import { logoutUser } from '../services/dataAcess/logoutA';
import { useNavigate } from 'react-router-dom';

interface LeftBarProps {
  scrollToTop: () => void;
  setContentToShow: (content: string) => void;
}

interface WeatherData {
  city: string;
  temperature: number;
  weather: string;
}

interface WeatherImages {
  [key: string]: string;
}

const LeftBar = ({ scrollToTop, setContentToShow }: LeftBarProps) => {
  const [isPopupVisible, setPopupVisible] = useState(false);
  const navigate = useNavigate();

  // Mock weather data for testing
  const mockWeatherData: WeatherData[] = [
    { city: 'Porto Alegre - Brasil', temperature: 17, weather: 'rain' },
    // Add more weather data as needed
  ];

  const [currentCityIndex, setCurrentCityIndex] = useState(0);

  const weatherImages: WeatherImages = {
    sun: 'https://media.istockphoto.com/id/620383954/photo/colorful-sunny-berlin-cityscape-seen-from-tower-of-the-zionskirche.webp?b=1&s=170667a&w=0&k=20&c=9J2nmDEDNeMoLix13oMmJ6EohUYyOmNfGNB1kV0dOwg=',
    rain: 'https://images.unsplash.com/photo-1600276871076-49d461d70795?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdhdGVyZHJvcHxlbnwwfDB8MHx8fDI%3D&w=1000&q=80',
    snow: 'https://st2.depositphotos.com/11451426/42848/i/450/depositphotos_428481276-stock-photo-beautiful-closeup-winter-window-pane.jpg',
    storm: 'https://preview.redd.it/1omj7u5914c31.jpg?auto=webp&s=f93816e1a482edeadc08f62646bd3e4ec4aa1f53',
  };


  const togglePopup = () => {
    setPopupVisible(!isPopupVisible);
  };

  const handleGoToHome = () => {
    setContentToShow('feed');
    scrollToTop();
  };

  const showUserProfile = () => {
    setContentToShow('profile');
    scrollToTop();
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate('/login');
    } catch (error) {
      console.error("Ocorreu um erro inesperado: " + error);
    }
  };

  const getWeatherImage = (weatherType: string) => {
    return weatherImages[weatherType] || 'https://example.com/default.jpg';
  };

  const weatherImage = getWeatherImage(mockWeatherData[currentCityIndex].weather);


  return (
    <div className='left-bar'>
      <div className='climate-carousel' style={{ backgroundImage: `url(${weatherImage})` }}>
        <div className='weather-item'>
          <div className='weather-info'>
            <span className='weather-temperature'>{mockWeatherData[currentCityIndex].temperature}°C</span>
            {/* Assuming you don't have FontAwesome icons for weather, using a div for now */}
            <span className='weather-city'>{mockWeatherData[currentCityIndex].city}</span>
          </div>
        </div>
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
        <button onClick={showUserProfile}>
          <FontAwesomeIcon className="button-icon" icon={faUser} size="lg" />
          <span className="button-label">Meu Perfil</span>
        </button>
        <hr />
        <button>
          <FontAwesomeIcon className="button-icon" icon={faCircleInfo} size="lg" />
          <span className="button-label">Suporte</span>
        </button>
        <hr />
        <button onClick={handleLogout}>
          <FontAwesomeIcon className="button-icon" icon={faSignOutAlt} size="lg" />
          <span className="button-label">Logout</span>
        </button>
      </div>

      {isPopupVisible && <SearchPopup togglePopup={togglePopup} />}
    </div>
  );
};

export default LeftBar;