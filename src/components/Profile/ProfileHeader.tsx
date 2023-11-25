// ProfileHeader.tsx
import React from 'react';
import '../../assets/styles/ProfileHeader.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import PostModel from '../PostModel';

interface ProfileHeaderProps {
    user: any; // Tipo do objeto de usuário
}

const exampleProfilePic = 'https://i.pinimg.com/originals/32/78/b4/3278b488022775a2c3c87f9e5c26fad3.jpg';
const exampleCoverPic = 'https://warsawtour.pl/wp-content/uploads/2018/08/Palace-of-Culture-and-Science-3_fot.-Piotr-Wierzbowski.jpg';

const currentDate = new Date();
const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user }) => {
    return (
        <div className='square'>
            <div className="profile-header">
                <div className="cover-photo" style={{ backgroundImage: `url(${exampleCoverPic})` }}>
                    {/* Cover Photo */}
                </div>
                <div className="profile-details">
                    <img className="profile-pic0" src={exampleProfilePic} alt="profile" />
                    <div className='info-box'>
                        <p><FontAwesomeIcon icon={faLocationDot} style={{ color: "#cccccc", marginRight: "3px" }} /> Lisboa, Portugal</p>
                        <button className="edit-profile-btn" onClick={undefined}>Editar Perfil</button>
                    </div>
                    <div className="user-details">
                        <div className="left-section">
                            <h1>{'Julia Almeida'}</h1>
                            <p>{'Sou a Julia, curto história antiga, matemática e viajar. Já fui a vários lugares, inclusive em Andorra.'}</p>
                        </div>
                    </div>
                </div>
            </div>
            <hr />
            <div className="user-posts">
                <PostModel
                    postid={'123'}
                    username={'Julia Almeida'}
                    userpicUrl={exampleProfilePic}
                    place={'Algum lugar fictício'}
                    content={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce id hendrerit metus.'}
                    type={'text'}
                    datetime={currentDate}
                />
                <PostModel
                    postid={'123'}
                    username={'Julia Almeida'}
                    userpicUrl={exampleProfilePic}
                    place={'Algum lugar fictício'}
                    content={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce id hendrerit metus.'}
                    type={'checkin'}
                    datetime={currentDate}
                />
                <PostModel
                    postid={'123'}
                    username={'Julia Almeida'}
                    userpicUrl={exampleProfilePic}
                    place={'Algum lugar fictício'}
                    content={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce id hendrerit metus.'}
                    type={'text'}
                    datetime={currentDate}
                />
            </div>
        </div>
    );
};

export default ProfileHeader;
