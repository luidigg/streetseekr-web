import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

import { IconButton } from '@mui/material';

const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    backdropFilter: 'blur(10px)',
};


const popupStyle = {
    padding: '2rem',
    paddingTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    color: '#FF9820',
    background: '#000',
    maxWidth: '400px',
    height: '550px',
    border: 'solid 2px orange',
    borderRadius: '20px',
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
    maxHeight: '75px',
};

const inputStylePassword = {
    background: 'transparent',
    border: 'solid 2px #FFF',
    maxWidth: '50%',
    '& .MuiFilledInput-root': {
        '& fieldset': {
            borderColor: '#FF9820', // Cor da borda do campo de senha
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
    marginTop: '10px',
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
    gap: '5px',
};

const createAccountTxt = {
    textAlign: 'center',
    fontSize: '1.5rem', // Tamanho da fonte
    color: '#FF9820',
    fontWeight: 700,
};

const closeIcon = {
    color: '#FF9820',
    width: '20px',
    marginLeft: '95%',
}

function formatNumericDate(input: string): string {
    if (input.length <= 2) {
        return input;
    } else if (input.length <= 4) {
        return `${input.slice(0, 2)}/${input.slice(2)}`;
    } else {
        return `${input.slice(0, 2)}/${input.slice(2, 4)}/${input.slice(4, 8)}`;
    }
}



const CreateAccountPopup: React.FC<{ alternarComponente: () => void }> = ({ alternarComponente }) => {
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        birthDate: '',
        bio: '',
        password: '',
        confirmPassword: '',
    });


    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        const numericValue = input.replace(/\D/g, ''); // Remova caracteres não numéricos
        const formattedDate = formatNumericDate(numericValue);
        setFormData((prevFormData) => ({ ...prevFormData, birthDate: formattedDate }));
    };


    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Add your logic for form submission here
    };


    return (
        <div style={overlayStyle}>
            <Paper elevation={0} sx={popupStyle}>
                <IconButton sx={closeIcon} onClick={alternarComponente} aria-label="Clear Input">
                    <CloseIcon />
                </IconButton>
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
                        onChange={handleDateChange}
                    />
                    <TextField
                        label="Bio (máximo 150 caracteres)"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        multiline
                        rows={2}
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
                            sx={{ ...inputStyle, ...inputStylePassword }}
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
                            sx={{ ...inputStyle, ...inputStylePassword }}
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
            </Paper>
        </div>
    );
};

export default CreateAccountPopup;