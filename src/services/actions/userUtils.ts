import { doc, getDoc } from 'firebase/firestore';
import { db, storage } from '../../firebase';

export const fetchUserData = async (user: string) => {
  if (!user) {
    console.log('Usuário não autenticado ou uid inválido.');
    console.log('UID>> ' + user);
    return null;
  }

  try {
    const userDocRef = doc(db, 'users', user);
    const userDocSnapshot = await getDoc(userDocRef);

    if (userDocSnapshot.exists()) {
      return userDocSnapshot.data();
    } else {
      console.log('Documento do usuário não encontrado no banco de dados.');
      return null;
    }
  } catch (error) {
    console.error('Erro ao buscar dados do usuário:', error);
    return null;
  }
};