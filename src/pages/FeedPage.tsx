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
import ProfileHeader from '../components/Profile/Profile';
import useAuth from '../services/actions/useAuth';
import { fetchUserData } from '../services/actions/userUtils';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import StrangeProfileHeader from '../components/Profile/StrangerProfile';


interface BasePost {
  type: string;
  userID: string;
  username: string;
  userpicUrl: string;
  datetime: Date;
  likes: number;

  text?: string;
  imageUrl?: string;
  place?: string;
}


const posts = [
  {
    type: '',

    postid: '',
    username: '',
    userpicUrl: '',
    datetime: new Date(),
    likes: 0,

    text: '',
    place: '',
    photo: '',

    userID: '',
  }
];



const FeedPage: React.FC = () => {
  const [newPost, setNewPost] = useState('');
  const [feed, setFeed] = useState(posts);
  const [isCheckInPopupOpen, setIsCheckInPopupOpen] = useState(false);
  const [isPhotoPopupOpen, setIsPhotoPopupOpen] = useState(false);
  const [contentToShow, setContentToShow] = useState('feed');
  const navigate = useNavigate();
  const auth = getAuth();

  ///////////////
  // Funções de renderização básicas
  //////////////
  const handleNewPostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewPost(e.target.value);
  };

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

  const handleProfileClick = (uid: string) => {
    window.history.pushState(null, '', `/user/${uid}`);
    setContentToShow('strangeProfile');
  };
  ///////////////////////



  ///////////////
  // Funções de acesso a dados
  //////////////

  // UID para acessar o perfil próprio do usuário
  const { currentUser } = useAuth();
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

  // Função de logout
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [auth, navigate]);


  // Função de postagem
  const handlePostSubmit = async () => {
    if (newPost.trim() === '') return;

    const textPostData: BasePost = {
      userID: userUID,
      username: userData?.name || 'anonymous',
      userpicUrl: userData?.profilePic || '/default-profile-pic.jpg',
      datetime: new Date(),
      likes: 0,

      type: 'text',
      text: newPost,
    };

    try {
      const postsCollectionRef = collection(db, 'posts');
      const docRef = await addDoc(postsCollectionRef, textPostData);
      console.log('Post adicionado com sucesso. ID do documento:', docRef.id);
      fetchPosts();
    } catch (error) {
      console.error('Erro ao adicionar post:', error);
    }

    setNewPost('');
  };


  const fetchPosts = async () => {
    try {
      const postsCollectionRef = collection(db, 'posts');
      const querySnapshot = await getDocs(postsCollectionRef);
      const postsData = querySnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          type: data.type || '',

          postid: doc.id,
          username: data.username || '',
          userpicUrl: data.userpicUrl || '',
          datetime: data.datetime.toDate() || new Date(),
          likes: data.likes || 0,

          text: data.text || '',
          place: data.place || '',
          photo: data.imageUrl || '',

          userID: data.userID || '',
        };
      });

      // Ordenar os posts por data em ordem decrescente
      const sortedPostsData = postsData.sort((a, b) => b.datetime - a.datetime);
      setFeed(sortedPostsData);
    } catch (error) {
      console.error('Erro ao obter posts:', error);
    }
  };

  // Recuperação de postagens
  useEffect(() => {
    fetchPosts();
    const intervalId = setInterval(fetchPosts, 10000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <Navbar />
      <div className='main-container'>
        <div className='left-bar-div'>
          <LeftBar scrollToTop={scrollToTop} setContentToShow={setContentToShow} currentCity={userData?.location} />
        </div>
        <div className='feed-container'>
          {contentToShow === 'profile' && currentUser && (
            <div className='profile-container'>
              <ProfileHeader user={userUID} />
            </div>
          )}

          {contentToShow === 'strangeProfile' && currentUser && (
            <div className='profile-container'>
              <StrangeProfileHeader />
            </div>
          )}

          {contentToShow === 'feed' && (
            <>
              <div className='post-input'>
                <img src={userData?.profilePic || '/default-profile-pic.jpg'} className='publish-profile-pic' alt='profile' />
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
                    type={post.type}

                    postid={post.postid}
                    key={post.postid}
                    username={post.username}
                    userpicUrl={post.userpicUrl}
                    datetime={post.datetime}
                    likes={post.likes}

                    text={post.text}
                    place={post.place}
                    imageUrl={post.photo}
                    onProfileClick={() => handleProfileClick(post.userID)}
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
