import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

// Função de criação de conta
export const createUser = async (
  email: string,
  password: string,
  name: string,
  bio: string,
  birthDate: Date,
  
  profilePic: string = '',
  checkinNumber: number = 0,
  location: string = '',
) => {
  
  try {
    // Cria o usuário no Firebase Authentication
    const authUserCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    // Obtenha o ID do usuário criado
    const userId = authUserCredential.user.uid;

    // Adiciona informações adicionais ao Firestore
    const userRef = collection(db, "users");
    const newUser = await addDoc(userRef, {
      userId,
      email,
      bio,
      birthDate,
      
      profilePic,
      checkinNumber,
      location
    });

    console.log("Usuário criado com sucesso:", newUser.id);
    return newUser.id;
  
  } catch (error: any) {
    console.error("Erro ao criar usuário:", error.message);
    throw error;
  }
};

// Função de validação de e-mail
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}