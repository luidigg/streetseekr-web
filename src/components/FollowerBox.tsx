import React from 'react';
import '../assets/styles/FollowerBox.css';

interface FollowerBoxProps {
    name: string;
    userpicUrl: string;
}

const FollowerBoxModel: React.FC<FollowerBoxProps> = ({ name, userpicUrl }) => {
    return (
        <div className="follower-box">
            <div className='profile-pic-div'><img src={userpicUrl} alt={`${name}'s Profile Pic`} className="profile-picture" /></div>
            <div className="user-info">
                <h3>{name}</h3>
            </div>
        </div>
    );
};

export default FollowerBoxModel;
