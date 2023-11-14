import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { Input, Button } from '@mui/material';

import '../../assets/styles/PopupStyles.css';

const overlayStyle = {
  position: 'fixed' as 'fixed', // Corrigir o tipo da propriedade position
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'rgba(0, 0, 0, 0.7)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 999,
  backdropFilter: 'blur(10px)',
};


const closeIconStyle = {
  color: '#FF9820',
  width: '20px',
  marginLeft: '95%',
};

const popupStyle = {
  padding: '2rem',
  paddingTop: '1rem',
  display: 'flex',
  flexDirection: 'column' as 'column', // Corrigir o tipo da propriedade flexDirection
  alignItems: 'center',
  gap: '10px',
  color: '#FF9820',
  background: '#000',
  width: '400px',
  height: '550px',
  border: 'solid 2px orange',
  borderRadius: '20px',
};

const inputContainerStyle = {
  width: '100%', // Garante que o contêiner ocupe a largura total
  display: 'flex', // Alteração: Use flex para organizar os elementos em linha
  gap: '10px', // Espaçamento entre os elementos
  alignItems: 'center', // Alinha os elementos verticalmente ao centro
};

const inputStyle = {
  flex: 1, // Ocupa o restante do espaço disponível
  borderRadius: '10px',
  color: '#000',
  background: '#fff',
  padding: '15px',
  height: '45px',
};

const checkInButtonStyle = {
  borderRadius: '10px',
  background: '#FF9820',
  color: '#000',
  padding: '15px',
  height: '45px',
  fontWeight: 'bold',
};

type CheckInPopupProps = {
  togglePopup: () => void;
};

const CheckInPopup: React.FC<CheckInPopupProps> = ({ togglePopup }) => {
  const [checkInText, setCheckInText] = useState<string>('');

  const handleCheckInTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setCheckInText(text);
  };

  const handleCheckInSubmit = () => {
    // Handle the check-in submission here
    // You can send the check-in text to your server or perform any other necessary actions.
    console.log(`Check-in text: ${checkInText}`);
    // Close the popup
    togglePopup();
  };

  return (
    <div style={overlayStyle}>
      <Paper elevation={0} style={popupStyle} className='checkin-popup'>
        <IconButton style={closeIconStyle} onClick={togglePopup} aria-label="Clear Input">
          <CloseIcon />
        </IconButton>
        <h2>Fazer Check-In</h2>
        <div style={inputContainerStyle}>
          <Input
            placeholder="Onde você está agora?"
            type='text'
            fullWidth
            style={inputStyle}
            value={checkInText}
            onChange={handleCheckInTextChange}
            disableUnderline={true}
          />
        <Button onClick={handleCheckInSubmit} style={checkInButtonStyle}>
          Publicar
        </Button>
        </div>
      </Paper>
    </div>
  );
};

export default CheckInPopup;