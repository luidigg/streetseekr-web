import React, { ChangeEvent, useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { Input, Button } from '@mui/material';
import { db, storage } from '../../firebase';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import useAuth from '../../services/actions/useAuth';
import { fetchUserData } from '../../services/actions/userUtils';
import { collection, addDoc } from 'firebase/firestore';

interface PhotoPopupProps {
    togglePopup: () => void;
}

const overlayStyle = {
    position: 'fixed' as 'fixed',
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

const closeIconStyle = {
    color: '#FF9820',
    width: '20px',
    marginLeft: '95%',
};

const popupStyle = {
    padding: '2rem',
    paddingTop: '1rem',
    display: 'flex',
    flexDirection: 'column' as 'column',
    alignItems: 'center',
    gap: '10px',
    color: '#FF9820',
    background: '#000',
    width: '400px',
    height: '550px',
    border: 'solid 2px orange',
    borderRadius: '20px',
};

const picUploaderInput = {
    display: 'none', // Ocultar o input nativo
};

const uploadButtonLabel = {
    flex: 1,
    borderRadius: '10px',
    background: '#000',
    color: '#FF9820',
    border: 'solid 1px #FF9820',
    padding: '12px 15px 12px 15px',
    fontWeight: 'bold',
    cursor: 'pointer', // Alterar o cursor ao passar o mouse
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '45%',
};

const buttonsPost = {
    display: 'flex',
    justifyContent: 'space-between',
    width: '90%',
    gap: '10px',
}


const inputContainerStyle = {
    width: '100%',
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '10px',
    alignItems: 'center',
};

const inputStyle = {
    borderRadius: '10px',
    color: '#000',
    background: '#fff',
    padding: '15px',
    height: '45px',
    width: '90%',
};

const imagePreviewStyle = {
    maxWidth: '100%',
    maxHeight: '270px',
    borderRadius: '10px',
    marginBottom: '5px',
};

const postButtonStyle = {
    borderRadius: '10px',
    background: '#FF9820',
    color: '#000',
    padding: '15px',
    height: '45px',
    fontWeight: 'bold',
    width: '45%',
    border: 'solid 1px #FF9820',
};

const PhotoPopup: React.FC<PhotoPopupProps> = ({ togglePopup }) => {
    const [caption, setCaption] = useState<string>('');
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [newPost, setNewPost] = useState('');

    
    ////////////////////////////////////////////////////
    // UID para acessar o perfil próprio do usuário
    const { currentUser, signout } = useAuth();
    const userUID = currentUser?.uid as string;
    // Função para obtenção dos dados do usuário em objeto 'userData'
    const [userData, setUserData] = useState<any>(null);
    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchUserData(userUID);
            if (data) {
                setUserData(data);
            }
        };

        fetchData();
    }, [userUID]);
    ///////////////////////////////////////////////////



    useEffect(() => {
        if (selectedImage) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(selectedImage);
        } else {
            setImagePreview(null);
        }
    }, [selectedImage]);

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
            setSelectedImage(file);
        }
    };

    const handlePostSubmit = async () => {
        if (!selectedImage) {
            console.error('Selecione uma imagem antes de publicar.');
            return;
        }

        try {
            // Crie uma referência no storage
            const storageRef = ref(storage, `publishPics/${selectedImage.name}`);

            // Faça o upload do arquivo
            await uploadBytes(storageRef, selectedImage);

            // Obtenha a URL de download
            const downloadURL = await getDownloadURL(storageRef);

            // Logs
            console.log('URL de download da imagem:', downloadURL);
            console.log('Caption:', caption);


            const photoPostData = {
                userID: userUID,
                username: userData?.name || 'anonymous',
                userpicUrl: userData?.profilePic || '/default-profile-pic.jpg',
                datetime: new Date(),
                likes: 0,

                type: 'photo',
                imageUrl: downloadURL,
                text: caption,
            }

            try {
                const postsCollectionRef = collection(db, 'posts');
                const docRef = await addDoc(postsCollectionRef, photoPostData);
                console.log('Post adicionado com sucesso. ID do documento:', docRef.id);
              } catch (error) {
                console.error('Erro ao adicionar post:', error);
              }
          
              setNewPost('');

        } catch (error) {
            console.error('Erro ao fazer upload da imagem:', error);
        }

        // Close the popup
        togglePopup();
        return;
    };

    return (
        <div style={overlayStyle}>
            <Paper elevation={0} style={popupStyle} className='photo-post-popup'>
                <IconButton style={closeIconStyle} onClick={togglePopup} aria-label="Clear Input">
                    <CloseIcon />
                </IconButton>
                <h2>Postar Foto</h2>
                <div style={inputContainerStyle}>
                    {imagePreview && <img src={imagePreview} alt="Preview" style={imagePreviewStyle} />}
                    {imagePreview && (
                        <Input
                            placeholder="Adicione uma legenda..."
                            type='text'
                            fullWidth
                            style={inputStyle}
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                            disableUnderline={true}
                        />
                    )}
                    <div style={buttonsPost}>
                        <label htmlFor="picUploader" style={uploadButtonLabel}>
                            Escolher Foto
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            id="picUploader"
                            style={picUploaderInput}
                            onChange={handleImageChange}
                        />
                        <Button onClick={handlePostSubmit} style={postButtonStyle}>
                            Publicar
                        </Button>
                    </div>
                </div>
            </Paper>
        </div>
    );
};

export default PhotoPopup;