import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

import { IconButton } from '@mui/material';
import { createUser } from '../services/dataAcess/createA';
import { useNavigate } from 'react-router-dom';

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
    height: '580px',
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




////////
////////



const CreateAccountPopup: React.FC<{ alternarComponente: () => void }> = ({ alternarComponente }) => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: '',
        name: '',
        profilePic: '',
        bio: '',
        location: '',
        birthDate: '',
    });

    const [errors, setErrors] = useState({
        username: '',
        password: '',
        name: '',
        birthDate: '',
    });

    const navigate = useNavigate();

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        const numericValue = input.replace(/\D/g, ''); // Remova caracteres não numéricos
        const formattedDate = formatNumericDate(numericValue);
        setFormData((prevFormData) => ({ ...prevFormData, birthDate: formattedDate }));
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            // Adicione lógica para validar campos antes de chamar createUser, se necessário
            const isoFormattedDate = formData.birthDate.split('/').reverse().join('/');
            const birthDate = new Date(isoFormattedDate);
            
            const formatedUsername = '@' + formData.username;

            // Zera os erros antes de cada submissão
            setErrors({
                username: '',
                password: '',
                name: '',
                birthDate: '',
            });

            // Verifica se o campo name está vazio
            if (formData.name.trim() === '') {
                setErrors((prevErrors) => ({ ...prevErrors, name: 'O campo "Nome" não pode estar vazio.' }));
                console.log('aaaaaaaaaaaaaaaaaaaaaaaaaa')
                return;
            }

            // Verifica se o username está vazio e atribui um valor padrão se necessário
            if (formData.username.trim() === '') {
                setErrors((prevErrors) => ({ ...prevErrors, username: 'O nome de usuário não pode estar vazio.' }));
                return;
            }

            
            // NASCIMENTO
            // Defina um intervalo razoável de 14 a 120 anos
            const minAgeDate = new Date();
            minAgeDate.setFullYear(minAgeDate.getFullYear() - 120);

            const maxAgeDate = new Date();
            maxAgeDate.setFullYear(maxAgeDate.getFullYear() - 13);

            // se usuario > 120 anos
            if (birthDate < minAgeDate) {
                setErrors((prevErrors) => ({ ...prevErrors, birthDate: 'A data de nascimento não é válida' }));
                return;
            }

            // se usuario < 14 anos
            if (birthDate > maxAgeDate) {
                setErrors((prevErrors) => ({ ...prevErrors, birthDate: 'A idade mínima recomendada para uso da aplicação é de 14 anos.' }));
                return;
            }

            // Verifica se a senha está vazia e atribui um valor padrão se necessário
            if (formData.password === '') {
                setErrors((prevErrors) => ({ ...prevErrors, password: 'O campo de senha não pode estar vazio.' }));
                return;
            }

            // Verifica se a senha de confirmação é diferente da senha
            if (formData.password !== formData.confirmPassword) {
                setErrors((prevErrors) => ({ ...prevErrors, password: 'A senha de confirmação não corresponde à senha original.' }));
                return;
            }


            // Chame a função createUser com os dados do formulário
            const userId = await createUser(
                formatedUsername,
                formData.password,
                formData.name,

                formData.profilePic,
                formData.bio,
                birthDate,
            );

            console.log('Usuário criado com sucesso! ID:', userId);

            // Redirecionamento após o sucesso do formulário
            navigate('/');

        } catch (error: any) {
            console.error('Erro ao criar usuário:', error.message);
            // Adicione lógica para lidar com o erro, se necessário
        }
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
                    {errors.name && <Typography color="error" fontSize={12}>{errors.name}</Typography>}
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
                    {errors.username && <Typography color="error" fontSize={12}>{errors.username}</Typography>}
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
                    {errors.birthDate && <Typography color="error" fontSize={12}>{errors.birthDate}</Typography>}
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
                    {errors.password && <Typography color="error" fontSize={12}>{errors.password}</Typography>}
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={buttonStyle}
                        startIcon={<CheckIcon sx={{ '&:hover': { color: '#000' } }} />}
                        onClick={handleFormSubmit}
                    >
                    </Button>
                </form>
            </Paper>
        </div>
    );
};

export default CreateAccountPopup;