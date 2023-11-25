import React, { useEffect, useRef, useState } from 'react';
import '../assets/styles/FeedPage.css';
import PostModel from '../components/PostModel';
import Navbar from '../components/NavbarModel';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faImage } from '@fortawesome/free-regular-svg-icons';
import LeftBar from '../components/LeftBarModel';
import RightBar from '../components/RightBarModel';
import CheckInPopup from '../components/FeedPopups/LocationPostPopup';
import PhotoPopup from '../components/FeedPopups/PhotoPostPopup';
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import ProfileHeader from '../components/Profile/ProfileHeader';



const examplePic = 'https://plus.college.indiana.edu/images/profiles/profiles-768x768/assistant.jpg';
const examplePicLarge = 'https://i0.wp.com/www.eurodicas.com.br/wp-content/uploads/2018/03/tudo-sobre-a-dinamarca-2.jpg?fit=1360%2C907&ssl=1';

const posts = [
  {
    id: 1,
    type: 'text',
    postid: 'abc123',
    username: 'João Santos',

    place: 'Moscow, Russia',
    userpicUrl: 'URL_da_imagem_de_perfil_1',
    content: 'Primeira postagem no feed!',
    datetime: new Date('2023-10-31T10:00:00'), // Exemplo de data e hora
  },
  {
    id: 2,
    type: 'text',
    postid: 'abcJUAN',
    username: 'Paulo Gomes',

    place: 'Lisboa, Portugal',
    userpicUrl: 'URL_da_imagem_de_perfil_2',
    content: 'Outra postagem interessante. Mas dessa vez com mais linhas. Tipo, bastante linhas. Este código atualizado deve renderizar postagens de texto curto e postagens com fotos, aplicando estilos CSS apropriados. Certifique-se de fornecer as URLs reais das imagens de perfil e das imagens das postagens.',
    datetime: new Date('2023-10-31T11:30:00'), // Exemplo de data e hora
  },
  {
    id: 3,
    type: 'photo',
    postid: 'abc910',
    username: 'Irmão do João',

    place: 'Tokyo, Japao',
    userpicUrl: 'URL_da_imagem_de_perfil_3',
    content: 'Uma foto incrível!',
    imageUrl: 'URL_da_imagem_da_postagem_1',
    datetime: new Date('2023-10-31T12:45:00'), // Exemplo de data e hora
  },
  {
    id: 4,
    type: 'checkin',
    postid: 'abc910',
    username: 'Gustavo',
    place: 'Lisboa, Portugal',
    userpicUrl: 'URL_da_imagem_de_perfil_3',
    content: 'Uma foto incrível!',
    imageUrl: 'URL_da_imagem_da_postagem_1',
    datetime: new Date('2023-10-31T12:45:00'), // Exemplo de data e hora
  },
  // Adicione mais postagens conforme necessário
];



const FeedPage: React.FC = () => {
  const [newPost, setNewPost] = useState('');
  const [feed, setFeed] = useState(posts);
  const [isCheckInPopupOpen, setIsCheckInPopupOpen] = useState(false);
  const [isPhotoPopupOpen, setIsPhotoPopupOpen] = useState(false);
  const [contentToShow, setContentToShow] = useState('feed');
  const navigate = useNavigate();
  const auth = getAuth();

  // Verifica se há um usuário autenticado
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate('/login');
      }
    });

    return () => unsubscribe();
  }, [auth, navigate]);


  const openCheckInPopup = () => {
    setIsCheckInPopupOpen(true);
  };

  const openPhotoPopup = () => {
    setIsPhotoPopupOpen(true);
  }

  const feedPageRef = useRef<HTMLDivElement | null>(null);

  const scrollToTop = () => {
    if (feedPageRef.current) {
      feedPageRef.current.scrollTop = 0;
    }
  }

  const handleNewPostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewPost(e.target.value);
  };

  const handlePostSubmit = () => {
    if (newPost.trim() === '') return;

    const newPostObject = {
      id: 4,
      type: 'text',
      postid: 'abc123',
      username: 'current_user',
      place: 'Lisboa, Portugal',
      userpicUrl: examplePic, // Use a URL real da imagem de perfil
      content: newPost,
      datetime: new Date(), // Use a data atual
      imageUrl: undefined, // Defina imageUrl como undefined para posts de texto
    };

    setFeed([newPostObject, ...feed]);
    setNewPost('');
  };
  

  return (
    <>
      <Navbar />
      <div className='main-container'>
        <div className='left-bar-div'>
          <LeftBar scrollToTop={scrollToTop} setContentToShow={setContentToShow} />
        </div>
        <div className='feed-container'>
          {contentToShow === 'profile' && (
            <div className='profile-container'>
              <ProfileHeader user={''} />
            </div>
          )}

          {contentToShow === 'feed' && (
            <>
              <div className='post-input'>
                <img src={examplePic} className='publish-profile-pic' alt='profile' />
                <input
                  type='text'
                  maxLength={300}
                  placeholder="Onde você está agora?"
                  value={newPost}
                  onChange={handleNewPostChange}
                />
              </div>
              <div className='post-options'>
                <div>
                  <FontAwesomeIcon className='option-icon' icon={faImage} size="lg" onClick={openPhotoPopup} />
                  <FontAwesomeIcon className='option-icon' icon={faLocationDot} size='lg' onClick={openCheckInPopup} />
                </div>
                <button onClick={handlePostSubmit}>Postar</button>
              </div>
              <hr style={{ border: 'solid 1px #3e1c0a', width: '100%' }} />
              <div className='post-list' ref={feedPageRef}>
                {feed.map((post) => (
                  <PostModel
                    key={post.id}
                    postid={post.postid}
                    username={post.username}
                    place={post.place}
                    userpicUrl={examplePic} // Certifique-se de que userpicUrl seja definido corretamente
                    content={post.content}
                    type={post.type}
                    imageUrl={examplePicLarge} // Certifique-se de que imageUrl seja definido corretamente
                    datetime={post.datetime}
                  />
                ))}
              </div>
            </>
          )}

        </div>
        <div className='right-bar-div'>
          <RightBar />
        </div>
      </div>
      {isCheckInPopupOpen && (
        <CheckInPopup togglePopup={() => setIsCheckInPopupOpen(false)} />
      )}
      {isPhotoPopupOpen && (
        <PhotoPopup togglePopup={() => setIsPhotoPopupOpen(false)} />
      )}
    </>
  );
};

export default FeedPage;
