// RightBar.js
import React, { useEffect, useState } from 'react';
import '../assets/styles/RightBar.css';
import FollowerBoxModel from './FollowerBox';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

interface UserData {
  id: string;
  name: string;
  email: string;
  profilePic: string;
}

const fetchUsersData = async () => {
  const usersCollection = collection(db, 'users');
  const usersSnapshot = await getDocs(usersCollection);

  const usersData = usersSnapshot.docs.map((doc) => {
    const userData = doc.data() as UserData; // Certifique-se de fazer a conversão de tipo aqui
    return {
      ...userData,
    };
  });

  return usersData;
};

const RightBar: React.FC = () => {
  const [usersData, setUsersData] = useState<UserData[]>([]);

  const followRequests = [
    'Daniel Santos quer seguir você',
    'maCHIne_875 quer seguir você',
    // Adicione mais solicitações conforme necessário
  ];

  useEffect(() => {
    // Obtenha os dados dos usuários
    const fetchUsers = async () => {
      const users = await fetchUsersData();
      setUsersData(users);
    };

    fetchUsers();
  }, []);

  return (
    <div className='right-bar'>
      <div className='follow'>
        <h3 className='box-title'>Solicitações para seguir</h3>
        <ul>
          {followRequests.map((request, index) => (
            <li key={index} className="follow-request">
              {request}
              <button className="accept-button">Aceitar</button>
              <button className="reject-button">Rejeitar</button>
            </li>
          ))}
        </ul>
      </div>
      <hr />
      <h3 className='box-title'>Chat</h3>
      <div className='chat'>
        <ul className='chat-people'>
          {usersData.map((user) => (
            <FollowerBoxModel
              key={user.email}
              name={user.name}
              userpicUrl={user.profilePic}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RightBar;