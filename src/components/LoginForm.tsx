import React from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const paperStyle = {
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  color: 'orange',
  background: 'transparent',
};

const inputStyle = {
  borderRadius: 4,
  color: 'orange',
  background: 'white',
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: 'transparent', // Altere a cor da borda do campo de texto
    },
    '&:hover fieldset': {
      borderColor: 'orange', // Altere a cor da borda em hover
    },
    '&.Mui-focused fieldset': {
      borderColor: 'transparent', // Cor da borda quando em foco
    },
  },
};

const entrarTxt = {
  textAlign: 'center',
  fontSize: '2rem', // Tamanho da fonte
  color: 'orange',
};

const buttonStyle = {
  background: 'orange',
  color: 'white',
  borderRadius: 4,
};

const LoginPanel: React.FC = () => {
  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={paperStyle}>
        <Typography variant="h3" sx={entrarTxt}>Entrar</Typography>
        <form>
          <TextField label="E-mail" variant="filled" margin="normal" fullWidth required sx={inputStyle} />
          <TextField label="Senha" variant="filled" margin="normal" type="password" fullWidth required sx={inputStyle} />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={buttonStyle}>
            Entrar
          </Button>
        </form>
        <p>Ainda não tem uma conta? <a href='?'>Criar conta</a></p>
      </Paper>
    </Container>
  );
};

export default LoginPanel;