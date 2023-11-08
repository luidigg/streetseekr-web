import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { Input, Button } from '@mui/material';

import '../../assets/PopupStyles.css';

const overlayStyle = {
  position: 'fixed',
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
  flexDirection: 'column',
  alignItems: 'center',
  gap: '10px',
  color: '#FF9820',
  background: '#000',
  width: '400px',
  height: '550px',
  border: 'solid 2px orange',
  borderRadius: '20px',
};

const inputStyle = {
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
      <Paper elevation={0} sx={popupStyle} className='checkin-popup'>
        <IconButton sx={closeIconStyle} onClick={togglePopup} aria-label="Clear Input">
          <CloseIcon />
        </IconButton>
        <h2>Create Check-In</h2>
        <Input
          placeholder="Share your check-in..."
          type='text'
          fullWidth
          sx={inputStyle}
          value={checkInText}
          onChange={handleCheckInTextChange}
          disableUnderline={true}
        />
        <Button
          onClick={handleCheckInSubmit}
          sx={checkInButtonStyle}
        >
          Share Check-In
        </Button>
      </Paper>
    </div>
  );
};

export default CheckInPopup;