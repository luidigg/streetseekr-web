import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { loginUser } from '../services/dataAcess/loginA';
import { useNavigate } from 'react-router-dom';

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
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: 'transparent',
    },
    '&:hover fieldset': {
      borderColor: '#FF9820',
    },
    '&.Mui-focused fieldset': {
      borderColor: 'transparent',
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
    username: '',
    password: '',
  });

  const [errors, setErrors] = useState({
    username: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const arrname = '@' + formData.username;

      // Zera os erros antes de cada submissão
      setErrors({
        username: '',
        password: '',
      });

      // Verifica se o campo username está vazio
      if (formData.username.trim() === '') {
        setErrors((prevErrors) => ({ ...prevErrors, username: 'Insira um nome de usuário válido' }));
        return;
      }

      // Verifica se o campo password está vazio
      if (formData.password.trim() === '') {
        setErrors((prevErrors) => ({ ...prevErrors, password: 'Insira uma senha válida' }));
        return;
      }

      const result = await loginUser(arrname, formData.password);

      if (result.success) {
        // Login bem-sucedido! Faça algo, como redirecionar para a página principal.
        console.log('Login bem-sucedido! ID:', result.userId);
        // Redirecionamento após o sucesso do formulário
        navigate('/');
      } else {
        // Exiba uma mensagem de erro, como:
        console.error('Erro ao fazer login:', result.error);
        const errorMSG = result.error !== undefined ? result.error : 'Ocorreu um erro desconhecido.';
        setErrors((prevErrors) => ({ ...prevErrors, username: errorMSG }));
        return;
      }
    } catch (error: any) {
      console.error('Erro ao fazer login:', error.message);
      setErrors((prevErrors) => ({ ...prevErrors, username: 'Ocorreu um erro desconhecido.' }));
      return;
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
            label="Nome de usuário"
            variant="filled"
            margin="normal"
            InputProps={{ disableUnderline: true }}
            inputProps={{ maxLength: 30 }}
            fullWidth
            sx={inputStyle}
            name="username"
            value={formData.username}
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
          {errors.username && <Typography color="error" fontSize={14} marginTop={'5px'}>{errors.username}</Typography>}
          {errors.password && <Typography color="error" fontSize={14} marginTop={'5px'}>{errors.password}</Typography>}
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
