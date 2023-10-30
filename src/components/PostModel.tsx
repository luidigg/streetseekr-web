import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { faPaperPlane } from '@fortawesome/free-regular-svg-icons';

import '../assets/PostModel.css'; // Importe o arquivo de estilos

interface PostProps {
  username: string;
  userpicUrl: string;
  content: string;
  type: string; // Adicione uma propriedade 'type' para indicar o tipo de post
  imageUrl?: string; // URL da imagem (opcional) para postagens com foto
}

const PostModel: React.FC<PostProps> = ({ username, userpicUrl, content, type, imageUrl }) => {
  if (type === 'text') {
    // Renderizar post de texto curto
    return (
      <div className='post'>
        <div className='post-header'>
          <img src={userpicUrl} className='profile-pic-post' alt='Profile Pic' />
          <div className='post-username'>{username}</div>
        </div>
        <div className='post-content'>{content}</div>
        <hr className='interaction-divisor' />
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
  } else if (type === 'photo') {
    // Renderizar post com foto e descrição
    return (
      <div className='post'>
        <div className='post-header'>
          <img src={userpicUrl} className='profile-pic-post' alt='Profile Pic' />
          <div className='post-username'>{username}</div>
        </div>
        <div className='post-content'>{content}</div>
        <img src={imageUrl} className='post-image' alt='Post Image' />
        <hr className='interaction-divisor' />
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
  } else {
    // Lida com outros tipos de post, se necessário
    return null;
  }
};

export default PostModel;
