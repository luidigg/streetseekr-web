import React from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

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
  return (
    <Container maxWidth="xs">
      <Paper elevation={0} sx={paperStyle}>
        <Typography variant="h3" sx={entrarTxt}>
          Entrar
        </Typography>
        <form>
          <TextField
            label="E-mail"
            variant="filled"
            margin="normal"
            InputProps={{ disableUnderline: true }}
            fullWidth
            required
            sx={inputStyle}
          />
          <TextField
            label="Senha"
            variant="filled"
            margin="normal"
            type="password"
            InputProps={{ disableUnderline: true }}
            fullWidth
            required
            sx={inputStyle}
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
