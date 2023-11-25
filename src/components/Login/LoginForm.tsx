import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { loginUser } from '../../services/dataAcess/loginA';
import { useNavigate } from 'react-router-dom';
import { isValidEmail } from '../../services/dataAcess/createA';

// Defina o tipo LoginPanelProps antes de usá-lo
interface LoginPanelProps {
  alternarComponente: () => void;
}

const paperStyle = {
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  color: '#FF9820',
  background: 'transparent',
};

const inputStyle = {
  borderRadius: 4,
  color: '#FF9820',
  background: 'white',
  '& .MuiInputLabel-root': {
    color: '#505050', // Cor padrão do rótulo
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#505050', // Cor do rótulo quando o campo está em foco
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: 'transparent',
    },
    '&:hover fieldset': {
      borderColor: '#FF9820',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#FF9820',
    },
  },
};

const entrarTxt = {
  textAlign: 'center',
  fontSize: '2rem',
  color: '#FF9820',
  fontWeight: 700,
};

const linkCreateAccount = {
  color: '#FF9820',
};

const buttonStyle = {
  background: '#000',
  border: '1px solid #FF9820',
  marginTop: '15px',
  color: '#FF9820',
  borderRadius: 4,
  '&:hover': {
    background: '#FF9820',
    border: '1px solid #FF9820',
    color: '#000',
  },
};

const LoginPanel: React.FC<LoginPanelProps> = ({ alternarComponente }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({
    errbox: '',
  });

  const navigate = useNavigate();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Zera os erros antes de cada submissão
      setErrors({
        errbox: '',
      });

      // Verifica se o campo email está vazio
      if (formData.email.trim() === '' || !isValidEmail(formData.email.trim())) {
        setErrors((prevErrors) => ({ ...prevErrors, email: 'Insira um email válido' }));
        return;
      }

      // Verifica se o campo password está vazio
      if (formData.password.trim() === '') {
        setErrors((prevErrors) => ({ ...prevErrors, password: 'Insira a senha' }));
        return;
      }

      // Chama a função loginUser
      const user = await loginUser(formData.email, formData.password);

      if (user) {
        console.log('Login bem-sucedido! ID:', user.uid);
        navigate('/');
      } 
      else {
        setErrors((prevErrors) => ({ ...prevErrors, email: 'Credenciais inválidas (?)' }));
      }
    } catch (error: any) {
      console.error('Erro ao fazer login:', error.message);
      setErrors((prevErrors) => ({ ...prevErrors, email: 'Credenciais inválidas' }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={0} sx={paperStyle}>
        <Typography variant="h3" sx={entrarTxt}>
          Entrar
        </Typography>
        <form onSubmit={handleFormSubmit}>
          <TextField
            label="Email"
            variant="filled"
            margin="normal"
            InputProps={{ disableUnderline: true }}
            inputProps={{ maxLength: 30 }}
            fullWidth
            sx={inputStyle}
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          />
          <TextField
            label="Senha"
            variant="filled"
            margin="normal"
            type="password"
            InputProps={{ disableUnderline: true }}
            inputProps={{ maxLength: 30 }}
            fullWidth
            sx={inputStyle}
            name="password"
            value={formData.password}
            onChange={handleInputChange}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={buttonStyle}
          >
            Login
          </Button>
          {errors.errbox && <Typography color="error" fontSize={14} marginTop={'5px'}>{errors.errbox}</Typography>}
        </form>
        <p>
          Ainda não tem uma conta?{' '}
          <Typography
            sx={linkCreateAccount}
            component="a"
            href="#"
            onClick={alternarComponente}
          >
            Criar conta
          </Typography>
        </p>
      </Paper>
    </Container>
  );
};

export default LoginPanel;
