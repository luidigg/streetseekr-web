// ProfileHeader.tsx
import React, { useEffect, useState } from 'react';
import '../../assets/styles/ProfileHeader.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import PostModel from '../PostModel';
import { fetchUserData } from '../../services/actions/userUtils';

interface ProfileHeaderProps {
    user: any; // Tipo do objeto de usuário
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user }) => {
    const [userData, setUserData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchUserData(user);
            if (data) {
                setUserData(data);
            }
        };

        fetchData();
    }, [user]);

    const currentDate = new Date();
    const userPicURL = userData?.profilePic || '/default-profile-pic.jpg';
    const coverPicURL = userData?.coverPic || '/default-cover-pic.jpg';

    return (
        <div className='square'>
            <div className="profile-header">
                <div className="cover-photo" style={{ backgroundImage: `url(${coverPicURL})` }}>
                    {/* Cover Photo */}
                </div>
                <div className="profile-details">
                    <div className="social">
                        <img className="profile-pic0" src={userPicURL} alt="profile" />
                        <button className="edit-profile-btn" onClick={undefined}>Editar Perfil</button>
                    </div>
                    <div className='info-box'>
                        <p><FontAwesomeIcon icon={faLocationDot} style={{ color: "#cccccc", marginRight: "3px" }} /> {userData?.location || 'Localização não identificada'}</p>
                        <div className='checkin-container'>
                            <p>Checkin's</p>
                            <span className='checkin-num'>{userData?.checkinNumber || 0}</span>
                        </div>
                    </div>
                    <div className="user-details">
                        <div className="left-section">
                            <h1>{userData?.name || 'Anônimo (?)'}</h1>
                            <p>{userData?.bio || 'Sem biografia.'}</p>
                        </div>
                    </div>
                </div>
            </div>
            <hr />
            <div className="user-posts">
                <PostModel
                    type={'text'}
                    postid={'123'}
                    username={'Julia Almeida'}
                    userpicUrl={userPicURL}
                    datetime={currentDate}
                    likes={0}
                    text={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce id hendrerit metus.'}
                    place={'Algum lugar fictício'}
                    imageUrl={''}  // Não há uma propriedade equivalente no exemplo fornecido
                />

                <PostModel
                    type={'checkin'}
                    postid={'123'}
                    username={'Julia Almeida'}
                    userpicUrl={userPicURL}
                    datetime={currentDate}
                    likes={0}
                    text={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce id hendrerit metus.'}
                    place={'Algum lugar fictício'}
                    imageUrl={''}
                />

                <PostModel
                    type={'photo'}
                    postid={'123'}
                    username={'Julia Almeida'}
                    userpicUrl={userPicURL}
                    datetime={currentDate}
                    likes={0}
                    text={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce id hendrerit metus.'}
                    place={'Algum lugar fictício'}
                    imageUrl={'https://classic.exame.com/wp-content/uploads/2023/07/GettyImages-1464145501.jpg?quality=70&strip=info&w=1024'}
                />

            </div>
        </div>
    );
};

export default ProfileHeader;
