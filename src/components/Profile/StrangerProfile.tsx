// ProfileHeader.tsx
import React, { useEffect, useState } from 'react';
import '../../assets/styles/ProfileHeader.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCakeCandles, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import PostModel from '../PostModel';
import { fetchUserData } from '../../services/actions/userUtils';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase';
import { useParams } from 'react-router-dom';


const StrangeProfileHeader = () => {
    const [userData, setUserData] = useState<any | null>(null);
    
    const pathSegments = window.location.pathname.split('/');
    const uid = pathSegments[pathSegments.indexOf('user') + 1];

    useEffect(() => {
        const fetchData = async () => {
            const data = await fetchUserData(uid);
            setUserData(data);
        };

        fetchData();
    }, [uid]);


    const [userPosts, setUserPosts] = useState<any[]>([]);

    useEffect(() => {
        const fetchUserPosts = async () => {
            try {
                const postsCollectionRef = collection(db, 'posts');
                const querySnapshot = await getDocs(query(postsCollectionRef, where('userID', '==', uid)));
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
                        imageUrl: data.imageUrl || '',
                    };
                });

                // Ordenar os posts por data em ordem decrescente
                const sortedUserPosts = postsData.sort((a, b) => b.datetime - a.datetime);
                setUserPosts(sortedUserPosts);
            } catch (error) {
                console.error('Erro ao obter posts do usuário:', error);
            }
        };

        fetchUserPosts();
    }, [userData]);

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
                        {/*<button className="edit-profile-btn" onClick={handleOpenEditProfilePopup}>
                            Editar perfil
                        </button> */}
                    </div>
                    <div className='info-box'>
                        <h1>{userData?.name || 'Anônimo (?)'}</h1>
                        <div className='checkin-container'>
                            <p>Checkin's</p>
                            <span className='checkin-num'>{userData?.checkinNumber || 0}</span>
                        </div>
                    </div>
                    <div className="user-details">
                        <div className="left-section">
                            <p>
                                <FontAwesomeIcon className='icon' icon={faCakeCandles} style={{ color: "#cccccc", marginRight: "3px" }} />
                                {userData?.birthDate ? userData.birthDate.toDate().
                                    toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })
                                    : ''}
                            </p>

                            <p><FontAwesomeIcon className='icon2' icon={faLocationDot} style={{ color: "#cccccc", marginRight: "3px" }} />
                                {userData?.location || 'Localização não identificada'}
                            </p>

                            <p>{userData?.bio || 'Sem biografia.'}</p>
                        </div>
                    </div>
                </div>
            </div>
            <hr />
            <div className="user-posts">
                {userPosts.map((post) => (
                    <PostModel
                        key={post.postid}
                        type={post.type}
                        postid={post.postid}
                        username={post.username}
                        userpicUrl={post.userpicUrl}
                        datetime={post.datetime}
                        likes={post.likes}
                        text={post.text}
                        place={post.place}
                        imageUrl={post.imageUrl}
                    />
                ))}
            </div>
        </div>
    );
};

export default StrangeProfileHeader;