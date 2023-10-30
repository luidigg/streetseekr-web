import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { faPaperPlane } from '@fortawesome/free-regular-svg-icons';

import '../styles/PostModel.css'; // Importe o arquivo de estilos

interface PhotoPostProps {
  username: string;
  content: string;
  imageUrl: string;
}

const PhotoPost: React.FC<PhotoPostProps> = ({ username, content, imageUrl }) => {
  return (
    <div className='post'>
      <div className='post-header'>
        <img src='?' className='profile-pic-post' alt='Profile Pic' />
        <div className='post-username'>{username}</div>
      </div>
      <div className='post-content'>{content}</div>
      <img src={imageUrl} className='post-image' alt='Post Image' />
      <div className='post-actions'>
        <button className='like-button'>
          <FontAwesomeIcon icon={faHeart} size='lg' style={{ color: "#ff9820" }} /> Curtir
        </button>
        <button className='message-button'>
          <FontAwesomeIcon icon={faPaperPlane} size="lg" style={{ color: "#ff9820" }} /> Enviar mensagem
        </button>
      </div>
    </div>
  );
};

export default PhotoPost;