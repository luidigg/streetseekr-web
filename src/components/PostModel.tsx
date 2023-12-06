import React from 'react';

import { format } from 'date-fns';
import ptBR from 'date-fns/locale/pt-BR';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { faPaperPlane } from '@fortawesome/free-regular-svg-icons';
import { faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons';

import '../assets/styles/PostModel.css'; // Importe o arquivo de estilos
import checkinArrow from '../assets/images/checkin-arrow.png';
import { doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';

interface PostProps {
  type: string; // 'type' para indicar o tipo de post

  postid: string;
  username: string;
  userpicUrl: string;
  datetime: Date;
  likes: number;

  place?: string;
  text?: string;
  imageUrl?: string; // URL da imagem (opcional) para postagens com foto

  onProfileClick?: () => void;
}

const PostModel: React.FC<PostProps> = ({ postid, username, userpicUrl, text, type, imageUrl, place, datetime, likes, onProfileClick, }) => {
  const formattedDate = format(datetime, "dd/MM/yyyy HH:mm", { locale: ptBR });

  const [postLikes, setPostLikes] = React.useState(likes);
  const [isLiked, setIsLiked] = React.useState(false);

  const [contextMenuVisible, setContextMenuVisible] = React.useState(false);
  const [contextMenuPosition, setContextMenuPosition] = React.useState({ top: 0, left: 0 });

  const showContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenuVisible(true);
    setContextMenuPosition({ top: e.clientY, left: e.clientX });
  };

  const handleLike = async () => {
    try {
      // Atualizar 'likes' no documento do post
      const postDocRef = doc(db, 'posts', postid);

      // Alterna o estado de curtida
      setIsLiked((prevIsLiked) => !prevIsLiked);

      // Atualiza o contador de curtidas com base no estado atual
      setPostLikes((prevLikesCount) => (isLiked ? prevLikesCount - 1 : prevLikesCount + 1));

      // Atualiza o campo 'likes' no documento do post no Firestore
      await updateDoc(postDocRef, {
        likes: isLiked ? increment(-1) : increment(1),
      });
    } catch (error) {
      console.error('Erro ao adicionar a curtida: ', error);
    }
  };

  const hideContextMenu = () => {
    setContextMenuVisible(false);
  };

  React.useEffect(() => {
    window.addEventListener('click', hideContextMenu);
    return () => {
      window.removeEventListener('click', hideContextMenu);
    };
  }, []);


  if (type === 'text') {
    // Renderizar post de texto curto
    return (
      <div className='post' onContextMenu={showContextMenu} onMouseLeave={hideContextMenu}>
        <div className='post-header'>
          <div className='profile-pic-post-object'>
            <img src={userpicUrl} onClick={onProfileClick} className='profile-pic-post' alt='Profile Pic' /></div>
          <div className='post-username'>
            {username}
            <span className='user-id'>{place}</span>
          </div>
          <div className='datetime-post'>{formattedDate}</div>
        </div>
        <div className='post-content'>{text}</div>
        <hr className='interaction-divisor' />
        <div className='post-actions'>
          <button className='like-button' onClick={handleLike}>
            <FontAwesomeIcon icon={isLiked ? faHeartSolid : faHeart} size='lg' style={{ color: "#ff9820" }} />
            {postLikes > 0 && <span>⠀{postLikes}</span>}
            {!postLikes && <span> Curtir</span>}
          </button>
          <button className='message-button'>
            <FontAwesomeIcon icon={faPaperPlane} size="lg" style={{ color: "#ff9820" }} /> Enviar mensagem
          </button>
        </div>

        <div className='context-menu' style={{ display: contextMenuVisible ? 'block' : 'none', top: contextMenuPosition.top, left: contextMenuPosition.left }}>
          <p>POST-ID: {postid}</p>
        </div>

      </div>
    );
  } else if (type === 'photo') {
    // Renderizar post com foto e descrição
    return (
      <div className='post' onContextMenu={showContextMenu} onMouseLeave={hideContextMenu}>
        <div className='post-header'>
          <div className='profile-pic-post-object'>
            <img src={userpicUrl} onClick={onProfileClick} className='profile-pic-post' alt='Profile Pic' /></div>
          <div className='post-username'>
            {username}
            <span className='user-id'>{place}</span>
          </div>
          <div className='datetime-post'>{formattedDate}</div>
        </div>
        <div className='post-content'>{text}</div>
        <img src={imageUrl} className='post-image' alt='Post' />
        <hr className='interaction-divisor' />
        <div className='post-actions'>
          <button className='like-button' onClick={handleLike}>
            <FontAwesomeIcon icon={isLiked ? faHeartSolid : faHeart} size='lg' style={{ color: "#ff9820" }} />
            {postLikes > 0 && <span>⠀{postLikes}</span>}
            {!postLikes && <span> Curtir</span>}
          </button>
          <button className='message-button'>
            <FontAwesomeIcon icon={faPaperPlane} size="lg" style={{ color: "#ff9820" }} /> Enviar mensagem
          </button>
        </div>

        <div className='context-menu' style={{ display: contextMenuVisible ? 'block' : 'none', top: contextMenuPosition.top, left: contextMenuPosition.left }}>
          <p>POST-ID: {postid}</p>
        </div>

      </div>
    );
  }
  else if (type === 'checkin') {
    // Renderizar post de check-in
    return (
      <div className='post' onContextMenu={showContextMenu} onMouseLeave={hideContextMenu}>
        <div className='post-header'>
          <div className='profile-pic-post-object'>
            <img src={userpicUrl} onClick={onProfileClick} className='profile-pic-post' alt='Profile Pic' /></div>
          <div className='post-username'>
            {username}
            <span className='user-id'>{place}</span>
          </div>
          <div className='datetime-post'>{formattedDate}</div>
        </div>

        <div className='checkin-content'>
          <img src={checkinArrow} alt='' />
          <div className='checkin-div'>
            <p>Fez CHECK-IN em</p>
            <h3 className='checkin-place'>{place}</h3>
          </div>
        </div>

        <hr className='interaction-divisor' />
        <div className='post-actions'>
          <button className='like-button' onClick={handleLike}>
            <FontAwesomeIcon icon={isLiked ? faHeartSolid : faHeart} size='lg' style={{ color: "#ff9820" }} />
            {postLikes > 0 && <span>⠀{postLikes}</span>}
            {!postLikes && <span> Curtir</span>}
          </button>
          <button className='message-button'>
            <FontAwesomeIcon icon={faPaperPlane} size="lg" style={{ color: "#ff9820" }} /> Enviar mensagem
          </button>
        </div>
        <div className='context-menu' style={{ display: contextMenuVisible ? 'block' : 'none', top: contextMenuPosition.top, left: contextMenuPosition.left }}>
          <p>POST-ID: {postid}</p>
        </div>
      </div>
    );
  } else {
    return null;
  }
};

export default PostModel;

