import React, { useEffect, useState } from 'react';
import '../assets/styles/LeftBar.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faHome, faUser, faSignOutAlt, faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import SearchPopup from './FeedPopups/SearchPopup';
import { logoutUser } from '../services/dataAcess/logoutA';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface LeftBarProps {
  scrollToTop: () => void;
  setContentToShow: (content: string) => void;
  currentCity: string;
}

interface WeatherData {
  city: string;
  temperature: number;
  weather: string;
}

interface WeatherImages {
  [key: string]: string;
}

const LeftBar = ({ scrollToTop, setContentToShow, currentCity }: LeftBarProps) => {
  const [isPopupVisible, setPopupVisible] = useState(false);
  const navigate = useNavigate();

  const weatherImages: WeatherImages = {
    moon: 'https://i.pinimg.com/originals/2d/fc/fd/2dfcfd1ccb15cd8040f1ca69bb830d6a.jpg',
    sun: 'https://media.istockphoto.com/id/620383954/photo/colorful-sunny-berlin-cityscape-seen-from-tower-of-the-zionskirche.webp?b=1&s=170667a&w=0&k=20&c=9J2nmDEDNeMoLix13oMmJ6EohUYyOmNfGNB1kV0dOwg=',
    rain: 'https://images.unsplash.com/photo-1600276871076-49d461d70795?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdhdGVyZHJvcHxlbnwwfDB8MHx8fDI%3D&w=1000&q=80',
    snow: 'https://st2.depositphotos.com/11451426/42848/i/450/depositphotos_428481276-stock-photo-beautiful-closeup-winter-window-pane.jpg',
    storm: 'https://preview.redd.it/1omj7u5914c31.jpg?auto=webp&s=f93816e1a482edeadc08f62646bd3e4ec4aa1f53',
    clouds: 'https://ch24.pl/wp-content/uploads/2015/10/langeeurope_wawa_skyline.jpg'
  };

  ///////
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const apiKey = '270a761b93efa7975401a54866e1ee1d';
        let cityToFetch = currentCity;

        if (!cityToFetch) {
          return;
        }

        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityToFetch}&units=metric&appid=${apiKey}`
        );

        const newWeatherData: WeatherData = {
          city: response.data.name,
          temperature: Math.round(response.data.main.temp),
          weather: response.data.weather[0].main.toLowerCase(),
        };

        setWeatherData(newWeatherData);
      } catch (error) {
        console.error('Erro ao obter dados do clima:', error);

        const apiKey2 = '56ff0496c7cf0e9e220f0936c9e7f902';
        const defaultCity = 'São Paulo,BR';

        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${defaultCity}&units=metric&appid=${apiKey2}`
        );

        const newWeatherData: WeatherData = {
          city: response.data.name,
          temperature: Math.round(response.data.main.temp),
          weather: response.data.weather[0].main.toLowerCase(),
        };

        setWeatherData(newWeatherData);
      }
    };


    fetchWeatherData();
    // Configura um intervalo para chamar a função a cada 10 minutos
    const intervalId = setInterval(() => {
      fetchWeatherData();
    }, 10 * 60 * 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [currentCity]);


  ///////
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

  const redirectToSupport = () => {
    const supportUrl = 'http://localhost/seekr_php/sender.php';
    window.open(supportUrl, '_blank');
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate('/login');
    } catch (error) {
      console.error("Ocorreu um erro inesperado: " + error);
    }
  };

  const defaultImage = 'https://img.freepik.com/fotos-premium/fundo-dinamico-gradiente-abstrato-laranja-e-preto_437781-1088.jpg';
  const getWeatherImage = (weatherType: string) => {
    let weatherCondition = '';

    // Se for limpo e dia, use a imagem de sol (sun)
    if (weatherType === 'clear' && new Date().getHours() >= 6 && new Date().getHours() < 18) {
      weatherCondition = 'sun';
    }

    // Se for limpo e noite, use a imagem de lua (moon)
    if (weatherType === 'clear' && (new Date().getHours() < 6 || new Date().getHours() >= 18)) {
      weatherCondition = 'moon';
    }

    if (weatherType === 'rain') {
      weatherCondition = 'rain';
    }

    if (weatherType === 'snow') {
      weatherCondition = 'snow';
    }

    if (weatherType === 'clouds') {
      weatherCondition = 'clouds';
    }

    if (weatherType === 'thunderstorm') {
      weatherCondition = 'storm';
    }

    console.log('?' + weatherType);

    return weatherImages[weatherCondition] || defaultImage;
  };

  return (
    <div className='left-bar'>
      <div className='climate-carousel' style={{ backgroundImage: `url(${getWeatherImage(weatherData?.weather || defaultImage)})` }}>
        <div className='weather-item'>
          <div className='weather-info'>
            <span className='weather-temperature'>{weatherData?.temperature || '??? '}°C</span>
            <span className='weather-city'>{weatherData?.city || 'Localização não especificada no perfil'}</span>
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
        <button onClick={redirectToSupport}>
          <FontAwesomeIcon className="button-icon" icon={faCircleInfo} size="lg" />
          <span className="button-label">Suporte</span>
        </button>
        <hr />
        <button onClick={handleLogout}>
          <FontAwesomeIcon className="button-icon" icon={faSignOutAlt} size="lg" />
          <span className="button-label">Logout</span>
        </button>
      </div>

      {isPopupVisible && <SearchPopup togglePopup={togglePopup} setContentToShow={setContentToShow} />}
    </div>
  );
};

export default LeftBar;