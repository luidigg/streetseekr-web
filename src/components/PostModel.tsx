import React from 'react';

import { format } from 'date-fns';
import ptBR from 'date-fns/locale/pt-BR';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-regular-svg-icons';
import { faPaperPlane } from '@fortawesome/free-regular-svg-icons';

import '../assets/styles/PostModel.css'; // Importe o arquivo de estilos
import checkinArrow  from '../assets/images/checkin-arrow.png';

interface PostProps {
  postid: string;
  username: string;
  userid: string;
  userpicUrl: string;
  place: string;
  content: string;
  type: string; // Adicione uma propriedade 'type' para indicar o tipo de post
  imageUrl?: string; // URL da imagem (opcional) para postagens com foto
  datetime: Date;
}

const PostModel: React.FC<PostProps> = ({ postid, userid, username, userpicUrl, content, type, imageUrl, place, datetime }) => {
  const formattedDate = format(datetime, "dd/MM/yyyy HH:mm", { locale: ptBR });

  const [contextMenuVisible, setContextMenuVisible] = React.useState(false);
  const [contextMenuPosition, setContextMenuPosition] = React.useState({ top: 0, left: 0 });

  const showContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenuVisible(true);
    setContextMenuPosition({ top: e.clientY, left: e.clientX });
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
          <img src={userpicUrl} className='profile-pic-post' alt='Profile Pic' />
          <div className='post-username'>
            {username}
            <span className='user-id'>{userid}</span>
          </div>
          <div className='datetime-post'>{formattedDate}</div>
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
          <img src={userpicUrl} className='profile-pic-post' alt='Profile Pic' />
          <div className='post-username'>
            {username}
            <span className='user-id'>{userid}</span>
          </div>
          <div className='datetime-post'>{formattedDate}</div>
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

        <div className='context-menu' style={{ display: contextMenuVisible ? 'block' : 'none', top: contextMenuPosition.top, left: contextMenuPosition.left }}>
          <p>POST-ID: {postid}</p>
        </div>

      </div>
    );
  }
  else if (type == 'checkin') {
    // Renderizar post de check-in
    return (
      <div className='post' onContextMenu={showContextMenu} onMouseLeave={hideContextMenu}>
        <div className='post-header'>
          <img src={userpicUrl} className='profile-pic-post' alt='Profile Pic' />
          <div className='post-username'>
            {username}
            <span className='user-id'>{userid}</span>
          </div>
          <div className='datetime-post'>{formattedDate}</div>
        </div>

        <div className='checkin-content'>
          <img src={checkinArrow} />
          <div className='checkin-div'>
            <p>Fez CHECK-IN em</p>
            <h3 className='checkin-place'>{place}</h3>
          </div>
        </div>

        <hr className='interaction-divisor' />
        <div className='post-actions'>
          <button className='like-button'>
            <FontAwesomeIcon icon={faHeart} size='lg' style={{ color: "#ff9820" }} /> Curtir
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
function useState(arg0: boolean): [any, any] {
  throw new Error('Function not implemented.');
}

