import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';

const paperStyle = {
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    color: '#FF9820',
    background: 'transparent',
};

const inputStyle = {
    borderRadius: 4,
    color: '#FF9820',
    background: 'white',
    '& .MuiFilledInput-root': {
        '& fieldset': {
            borderColor: 'transparent', // Altere a cor da borda do campo de texto
        },
        '&:hover fieldset': {
            borderColor: '#FF9820', // Altere a cor da borda em hover
        },
        '&.Mui-focused fieldset': {
            borderColor: 'transparent', // Cor da borda quando em foco
        },
    },
};

const inputStylePassword = {
    borderRadius: 4,
    color: '#FF9820',
    background: 'transparent',
    border: 'solid 2px #FFF',
    maxWidth: '50%',
    '& .MuiFilledInput-root': {
        '& fieldset': {
            borderColor: '#FF9820', // Cor da borda do campo de senha
        },
        '&:hover fieldset': {
            borderColor: '#FF9820',
        },
        '&.Mui-focused fieldset': {
            borderColor: 'transparent',
        },
    },
    '& input': {
        color: '#FFF', // Cor do texto do campo de senha
    },
};

const labelStyle = {
    color: '#5C5C5C', // Cor do rótulo (label) do campo de senha
};

const labelStylePass = {
    color: '#F1F1F1', // Cor do rótulo (label) do campo de senha
};

const buttonStyle = {
    background: '#000',
    padding: '14px',
    marginTop: '15px',
    border: '2px solid #FF9820',
    color: '#FF9820',
    borderRadius: 4,
    '&:hover': {
        background: '#FF9820', // Cor do hover
        border: '2px solid #FF9820',
        color: '#000'
    },
};

const inputContainerStyle = {
    display: 'flex',
    gap: '10px',
};

const createAccountTxt = {
    textAlign: 'center',
    fontSize: '2rem', // Tamanho da fonte
    color: '#FF9820',
    fontWeight: 700,
};

const infText = {
    color: '#FF9820',
    textAlign: 'center',
    fontSize: '15px',
};

const CreateAccountPanel: React.FC<{ alternarComponente: () => void }> = ({ alternarComponente }) => {
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        birthDate: '',
        bio: '',
        password: '',
        confirmPassword: '',
    });

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aqui você pode adicionar a lógica para enviar os dados do formulário para o servidor
    };

    return (
        <Container maxWidth="xs">
            <Paper elevation={0} sx={paperStyle}>
                <Typography variant="h3" sx={createAccountTxt}>Criar Conta</Typography>
                <form onSubmit={handleFormSubmit}>
                    <TextField
                        label="Nome"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        required
                        sx={inputStyle}
                        value={formData.name}
                        InputProps={{ disableUnderline: true }}
                        InputLabelProps={{ style: labelStyle }}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <TextField
                        label="Nome de Usuário"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        required
                        sx={inputStyle}
                        value={formData.username}
                        InputProps={{ disableUnderline: true }}
                        InputLabelProps={{ style: labelStyle }}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    />
                    <TextField
                        label="Data de Nascimento"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        required
                        sx={inputStyle}
                        value={formData.birthDate}
                        InputProps={{ disableUnderline: true }}
                        InputLabelProps={{ style: labelStyle }}
                        onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                    />
                    <TextField
                        label="Bio (máximo 150 caracteres)"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        multiline
                        rows={4}
                        inputProps={{ maxLength: 150 }}
                        sx={inputStyle}
                        value={formData.bio}
                        InputProps={{ disableUnderline: true }}
                        InputLabelProps={{ style: labelStyle }}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    />
                    <div style={inputContainerStyle}>
                        <TextField
                            label="Senha"
                            variant="filled"
                            margin="normal"
                            type="password"
                            fullWidth
                            required
                            sx={inputStylePassword}
                            value={formData.password}
                            InputProps={{ disableUnderline: true }}
                            InputLabelProps={{ style: labelStylePass }}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                        <TextField
                            label="Confirmação"
                            variant="filled"
                            margin="normal"
                            type="password"
                            fullWidth
                            required
                            sx={inputStylePassword}
                            value={formData.confirmPassword}
                            InputProps={{ disableUnderline: true }}
                            InputLabelProps={{ style: labelStylePass }}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        />
                    </div>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={buttonStyle}
                        startIcon={<CheckIcon sx={{ '&:hover': { color: '#000' } }} />}
                    >
                    </Button>
                </form>
                <p>Já possui conta? <Typography sx={infText} component="a" href='#' onClick={alternarComponente}>Entrar</Typography></p>
            </Paper>
        </Container>
    );
};

export default CreateAccountPanel;