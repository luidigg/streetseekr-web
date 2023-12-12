import React, { useState, useEffect, ChangeEvent } from 'react';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import { IconButton } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

import { updateUser, isValidEmail } from '../../services/dataAcess/updateA';
import { fetchUserData } from '../../services/actions/userUtils'; // Importe a função fetchUserData
import { format } from 'date-fns';
import { Timestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../../firebase';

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
    zIndex: 999,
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
            borderColor: 'transparent',
        },
        '&:hover fieldset': {
            borderColor: '#505050',
        },
        '&.Mui-focused fieldset': {
            borderColor: 'transparent',
        },
    },
    maxHeight: '75px',
};

const labelStyle = {
    color: '#5C5C5C',
};

const buttonStyle = {
    background: '#000',
    padding: '14px',
    marginTop: '10px',
    border: '2px solid #FF9820',
    color: '#FF9820',
    borderRadius: 4,
    '&:hover': {
        background: '#FF9820',
        border: '2px solid #FF9820',
        color: '#000',
    },
};

const closeIcon = {
    color: '#FF9820',
    width: '20px',
    marginLeft: '95%',
};

const editProfileTxt = {
    textAlign: 'center',
    fontSize: '1.5rem',
    color: '#FF9820',
    fontWeight: 700,
};


/*****************************/

const picUploaderInput = {
    display: 'none', // Ocultar o input nativo
};

const PicUploaderLabel = {
    flex: 1,
    borderRadius: '15px',
    background: '#000',
    color: '#FFF',
    border: 'solid 2px #FFF',
    padding: '12px 15px 12px 15px',
    fontWeight: 'bold',
    cursor: 'pointer', // Alterar o cursor ao passar o mouse
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
};

const PicUploader = {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    height: '100%',
    gap: '10px',
}


type EditProfilePopupProps = {
    userUID: string;
    togglePopup: () => void;
};

const EditProfilePopup: React.FC<EditProfilePopupProps> = ({ userUID, togglePopup }) => {
    const [selectedImage, setSelectedImage] = useState<File | null>(null);

    const [selectedProfileImage, setSelectedProfileImage] = useState<File | null>(null);
    const [selectedCoverImage, setSelectedCoverImage] = useState<File | null>(null);



    const formatDate = (timestamp: Timestamp): string => {
        const milliseconds = timestamp.seconds * 1000 + timestamp.nanoseconds / 1e6;
        return format(new Date(milliseconds), 'dd/MM/yyyy');
    };

    const [formData, setFormData] = useState<any>({
        name: '',
        email: '',
        birthDate: '',
        bio: '',
        profilePicture: '',
        coverPhoto: '',
        location: '',
    });

    const [errors, setErrors] = useState<any>({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                const user = userUID;
                const userData = await fetchUserData(user);

                if (userData) {
                    setFormData({
                        name: userData.name,
                        email: userData.email,
                        location: userData.location,
                        bio: userData.bio || '',
                        birthDate: formatDate(userData.birthDate),
                    });
                }
            } catch (error) {
                console.error('Erro ao obter dados do usuário:', error);
            }
        };

        fetchData();
    }, []);

    const correctBday: string = formData.birthDate;

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        let userProfilePicDownloadURL = '';
        let userCoverPicDownloadURL = '';

        try {
            setErrors({
                email: '',
                name: '',
            });

            if (formData.name.trim() === '') {
                setErrors((prevErrors: any) => ({ ...prevErrors, name: 'O campo "Nome" não pode estar vazio.' }));
                return;
            }

            if (formData.email.trim() === '' || !isValidEmail(formData.email.trim())) {
                setErrors((prevErrors: any) => ({ ...prevErrors, email: 'Insira um endereço de email válido.' }));
                return;
            }

            if (selectedProfileImage) {
                const profileStorageRef = ref(storage, `profilePics/${userUID}_${selectedProfileImage.name}`);
                await uploadBytes(profileStorageRef, selectedProfileImage);
                userProfilePicDownloadURL = await getDownloadURL(profileStorageRef);
                console.log('Imagem de perfil atualizada com sucesso!');
            } else {
                console.log('Nenhuma nova imagem de perfil selecionada.');
            }
            
            if (selectedCoverImage) {
                const coverStorageRef = ref(storage, `coverPics/${userUID}_${selectedCoverImage.name}`);
                await uploadBytes(coverStorageRef, selectedCoverImage);
                userCoverPicDownloadURL = await getDownloadURL(coverStorageRef);
                console.log('Imagem de capa atualizada com sucesso!');
            } else {
                console.log('Nenhuma nova capa selecionada.');
            }

            const isoFormattedDate = formData.birthDate.split('/').reverse().join('/');
            const birthDate = new Date(isoFormattedDate);

            const updatedUserId = await updateUser(
                userUID,
                formData.name,
                formData.bio,
                birthDate,
                formData.location,
                userProfilePicDownloadURL,
                userCoverPicDownloadURL,
            );

            console.log('Perfil atualizado com sucesso! ID:', updatedUserId);
            togglePopup();


        } catch (error: any) {
            console.error('Erro ao editar o perfil:', error.message);
            setErrors((prevErrors: any) => ({ ...prevErrors, password: 'Ocorreu um erro desconhecido: ' + error.message }));
        }
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
            setSelectedProfileImage(file);
        }
    };

    const handleCoverImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
            setSelectedCoverImage(file);
        }
    };
    

    return (
        <div style={overlayStyle}>
            <Paper elevation={0} sx={popupStyle}>
                <IconButton sx={closeIcon} aria-label="Clear Input" onClick={togglePopup}>
                    <CloseIcon />
                </IconButton>
                <Typography variant="h3" sx={editProfileTxt}>
                    Editar Perfil
                </Typography>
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

                    <div style={{ display: 'flex', gap: '10px', }}>
                        <TextField
                            label="Data de Nascimento"
                            variant="filled"
                            margin="normal"
                            fullWidth
                            sx={inputStyle}
                            value={correctBday}
                            InputProps={{ disableUnderline: true }}
                            InputLabelProps={{ style: labelStyle }}
                            onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                        />
                        <TextField
                            label="Localização"
                            variant="filled"
                            margin="normal"
                            fullWidth
                            sx={inputStyle}
                            value={formData.location}
                            InputProps={{ disableUnderline: true }}
                            inputProps={{ maxLength: 100 }}
                            InputLabelProps={{ style: labelStyle }}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        />
                    </div>
                    <p style={{ fontSize: '10.5px', textAlign: 'center', }}>Recomendamos o formato "[Nome da Cidade] , [Sigla do País]" para sua localização.</p>
                    <TextField
                        label="Bio"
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

                    <div style={{ display: 'flex', gap: '10px', margin: '10px 0px 20px' }}>
                        <div style={PicUploader}>
                            <label htmlFor="profilePicUploader" style={PicUploaderLabel}>
                                Nova foto de perfil
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                id="profilePicUploader"
                                style={picUploaderInput}
                                onChange={handleImageChange}
                            />
                        </div>

                        <div style={PicUploader}>
                            <label htmlFor="coverPicUploader" style={PicUploaderLabel}>
                                Nova foto de capa
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                id="coverPicUploader"
                                style={picUploaderInput}
                                onChange={handleCoverImageChange}
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={buttonStyle}
                        startIcon={<CheckIcon sx={{ '&:hover': { color: '#000' } }} />}
                        onClick={handleFormSubmit}
                    >
                        Salvar Alterações
                    </Button>

                </form>
            </Paper>
        </div>
    );
};

export default EditProfilePopup;