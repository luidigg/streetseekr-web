import React from 'react';
import '../assets/styles/FollowerBox.css';

interface FollowerBoxProps {
    name: string;
    username: string;
    userpicUrl: string;
}

const FollowerBoxModel: React.FC<FollowerBoxProps> = ({ name, username, userpicUrl }) => {
    return (
        <div className="follower-box">
            <img src={userpicUrl} alt={`${name}'s Profile Pic`} className="profile-picture" />
            <div className="user-info">
                <h3>{name}</h3>
                <p>@{username}</p>
            </div>
        </div>
    );
};

export default FollowerBoxModel;
