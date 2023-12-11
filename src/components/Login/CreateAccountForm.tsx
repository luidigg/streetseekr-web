import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';

import { IconButton } from '@mui/material';
import { createUser, isValidEmail } from '../../services/dataAcess/createA';
import { useNavigate } from 'react-router-dom';
import { PrivacyPoliticsLink, UseTermsLink } from './importantLinks';
import { faRotate } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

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
            borderColor: '#505050', // Altere a cor da borda em hover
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

function isValidDate(date: Date): boolean {
    if (!(date instanceof Date) || isNaN(date.getDate())) {
        return false;
    }

    // Verifica se o ano, mês e dia são diferentes de zero
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    return year > 1900 && month >= 0 && month <= 11 && day !== 0;
}



////////
////////



const CreateAccountPopup: React.FC<{ alternarComponente: () => void }> = ({ alternarComponente }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        bio: '',
        birthDate: '',
    });

    const [errors, setErrors] = useState({
        email: '',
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

    const [loading, setLoading] = useState(false);

    const handleFormSubmit = async (e: React.FormEvent) => {
        setLoading(true);
        e.preventDefault();

        try {
            // Adicione lógica para validar campos antes de chamar createUser, se necessário
            const isoFormattedDate = formData.birthDate.split('/').reverse().join('/');
            const birthDate = new Date(isoFormattedDate);

            // Zera os erros antes de cada submissão
            setErrors({
                email: '',
                password: '',
                name: '',
                birthDate: '',
            });

            // Verifica se o campo name está vazio
            if (formData.name.trim() === '') {
                setErrors((prevErrors) => ({ ...prevErrors, name: 'O campo "Nome" não pode estar vazio.' }));
                return;
            }

            // Verifica se o email está vazio e atribui um valor padrão se necessário
            if (formData.email.trim() === '' || !isValidEmail(formData.email.trim())) {
                setErrors((prevErrors) => ({ ...prevErrors, email: 'Insira um endereço de email válido.' }));
                return;
            }


            // NASCIMENTO

            // idade mínima de 14 anos
            const maxAgeDate = new Date();
            maxAgeDate.setFullYear(maxAgeDate.getFullYear() - 13);

            // se não for inserida data OU usuario nasceu antes de 1901 (improvavel XD)
            if (!isValidDate(birthDate)) {
                setErrors((prevErrors) => ({ ...prevErrors, birthDate: 'Insira uma data de nascimento válida' }));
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

            if (formData.password.length < 6) {
                setErrors((prevErrors) => ({ ...prevErrors, password: 'A senha deve conter no mínimo 6 caracteres.' }));
                return;
            }


            // Chame a função createUser com os dados do formulário
            const userId = await createUser(
                formData.email,
                formData.password,

                formData.name,
                formData.bio,
                birthDate,
            );

            console.log('Usuário criado com sucesso! ID:', userId);

            // Redirecionamento após o sucesso do formulário
            navigate('/');

        } catch (error: any) {
            console.error('Erro ao criar usuário:', error.message);
            setErrors((prevErrors) => ({ ...prevErrors, password: 'Ocorreu um erro desconhecido: ' + error.message }));
            return;
            // Adicione lógica para lidar com o erro, se necessário
        }
        finally {
            setLoading(false);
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
                        label="Nome de usuário"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        required
                        sx={inputStyle}
                        value={formData.name}
                        InputProps={{ disableUnderline: true }}
                        inputProps={{ maxLength: 30 }}
                        InputLabelProps={{ style: labelStyle }}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    {errors.name && <Typography color="error" fontSize={12}>{errors.name}</Typography>}
                    <TextField
                        label="Email"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        required
                        sx={inputStyle}
                        value={formData.email}
                        InputProps={{ disableUnderline: true }}
                        inputProps={{ maxLength: 30 }}
                        InputLabelProps={{ style: labelStyle }}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    {errors.email && <Typography color="error" fontSize={12}>{errors.email}</Typography>}
                    <TextField
                        label="Data de Nascimento"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        required
                        sx={inputStyle}
                        value={formData.birthDate}
                        InputProps={{ disableUnderline: true }}
                        inputProps={{ maxLength: 30 }}
                        InputLabelProps={{ style: labelStyle }}
                        onChange={handleDateChange}
                    />
                    {errors.birthDate && <Typography color="error" fontSize={12}>{errors.birthDate}</Typography>}
                    <TextField
                        label="Bio (máximo 220 caracteres)"
                        variant="filled"
                        margin="normal"
                        fullWidth
                        multiline
                        rows={2}
                        sx={inputStyle}
                        value={formData.bio}
                        InputProps={{ disableUnderline: true }}
                        inputProps={{ maxLength: 220 }}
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
                            inputProps={{ maxLength: 30 }}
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
                            inputProps={{ maxLength: 30 }}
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
                        startIcon={loading ? <FontAwesomeIcon icon={faRotate} spin /> : <CheckIcon sx={{ '&:hover': { color: '#000' } }} />}
                        onClick={handleFormSubmit}
                    >
                    </Button>
                    <p style={{ fontSize: '10px', color: 'orange', marginTop: '5px' }} className='terms'>
                        Ao criar uma conta, você concorda com nossos
                        <a href={UseTermsLink} style={{ color: 'orange', textDecoration: 'underline', marginLeft: '4px' }}>Termos de uso</a> e
                        <a href={PrivacyPoliticsLink} style={{ color: 'orange', textDecoration: 'underline', marginLeft: '4px' }}>Política de privacidade</a>
                    </p>
                </form>
            </Paper>
        </div>
    );
};

export default CreateAccountPopup;