import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";


//Função de criação de conta
export const createUser = async (username: string, password: string, 
name: string, profilePic: string, bio: string, birthDate: Date) => {
  
    try {
    const userRef = collection(db, 'users');
    const newUser = await addDoc(userRef, {
      username,
      password,
      
      name,
      profilePic,
      bio,
      birthDate,
    });
    console.log('Usuário criado com sucesso:', newUser.id);
    return newUser.id;
  } catch (error: any) {
    console.error('Erro ao criar usuário:', error.message);
    throw error;
  }
};