import React, { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { Input, Button } from '@mui/material';

import '../../assets/styles/PopupStyles.css';
import useAuth from '../../services/actions/useAuth';
import fetchLocationSuggestions, { fetchUserData } from '../../services/actions/userUtils';
import { collection, addDoc, doc, increment, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';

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

  ////////////////////////////////////////////////
  // UID para acessar o perfil próprio do usuário
  const { currentUser, signout } = useAuth();
  const userUID = currentUser?.uid as string;

  // Função para obtenção dos dados do usuário em objeto 'userData'
  const [userData, setUserData] = useState<any>(null);
  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchUserData(userUID);
      if (data) {
        setUserData(data);
      }
    };

    fetchData();
  }, [userUID]);
  ///////////////////////////////////////////////



  const [suggestions, setSuggestions] = useState<string[]>([]);

  let debounceTimer: NodeJS.Timeout | null = null;
  
  const handleCheckInTextChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setCheckInText(text);
  
    // Limpar sugestões se o texto estiver vazio
    if (text.trim() === '') {
      setSuggestions([]);
      return; // Não precisa continuar se o texto estiver vazio
    }
  
    // Use debounce para aguardar 0.75 segundos antes de buscar sugestões
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    debounceTimer = setTimeout(async () => {
      const locationSuggestions = await fetchLocationSuggestions(text);
      setSuggestions(locationSuggestions);
    }, 250);
  };
  

  const handleSuggestionClick = (suggestion: string) => {
    // Atualize o texto do checkInText com a sugestão clicada
    setCheckInText(suggestion);

    // Limpe a lista de sugestões
    setSuggestions([]);
  };



  ////////////////////////////
  const handlePostSubmit = async () => {

    const checkinPostData = {
      userID: userUID,
      username: userData?.name || 'anonymous',
      userpicUrl: userData?.profilePic || '/default-profile-pic.jpg',
      datetime: new Date(),
      likes: 0,

      type: 'checkin',
      place: checkInText,
    }

    try {
      const postsCollectionRef = collection(db, 'posts');
      const docRef = await addDoc(postsCollectionRef, checkinPostData);
      console.log('Post adicionado com sucesso. ID do documento:', docRef.id);
    } catch (error) {
      console.error('Erro ao adicionar post:', error);
    }

    try {
      // Atualizar 'checkinNumber' no documento do usuário
      const userDocRef = doc(db, 'users', userUID);
      await updateDoc(userDocRef, {
        checkinNumber: increment(1), // Incrementar o valor atual por 1
      });
    } catch (error) {
      console.error('Erro ao adicionar post de check-in:', error);
    }

    // Feche o popup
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
          <Button onClick={handlePostSubmit} style={checkInButtonStyle}>
            Publicar
          </Button>
        </div>

        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            maxHeight: '350px',
            overflowY: 'auto',
            backgroundColor: 'transparent',
            position: 'relative',
            width: 'calc(100% - 5px)', // Ajuste conforme necessário
            display: suggestions.length > 0 && checkInText.trim() !== '' ? 'block' : 'none',
          }}
        >
          {suggestions.slice(0, 10).map((suggestion) => (
            <li
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
              style={{
                cursor: 'pointer',
                padding: '8px',
                borderBottom: '1px solid #ddd',
              }}
            >
              {suggestion}
            </li>
          ))}
        </ul>

      </Paper>
    </div>
  );
};

export default CheckInPopup;