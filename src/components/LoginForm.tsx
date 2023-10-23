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
  border: 'solid orange 2px'
};

const inputStyle = {
  borderRadius: 8,
  color: 'orange',
  background: 'white',
};

const buttonStyle = {
  background: 'orange',
  color: 'white',
};

const LoginPanel: React.FC = () => {
  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={paperStyle}>
        <Typography variant="h5">Login</Typography>
        <form>
          <TextField label="E-mail" variant="outlined" margin="normal" fullWidth required sx={inputStyle} />
          <TextField label="Senha" variant="outlined" margin="normal" type="password" fullWidth required sx={inputStyle} />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={buttonStyle}>
            Entrar
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPanel;
