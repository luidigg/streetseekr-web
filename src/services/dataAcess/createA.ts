import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db, storage } from "../../firebase";
import { doc, setDoc } from "firebase/firestore";
import { getDownloadURL, ref } from "firebase/storage";

const defaultProfilePicPath = "profilePics/default-profile-pic.jpg";
const defaultCoverPicPath = "coverPics/default-cover-pic.jpg";


// Função de criação de conta
export const createUser = async (
  email: string,
  password: string,
  name: string,
  bio: string,
  birthDate: Date,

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

    // Obter URL de download da imagem padrão
    const profilePic = await getDownloadURL(ref(storage, defaultProfilePicPath));
    const coverPic = await getDownloadURL(ref(storage, defaultCoverPicPath));

    // Obtenha o ID do usuário criado
    const uid = authUserCredential.user.uid;

    // Adiciona informações adicionais ao Firestore
    const userDocRef = doc(db, 'users', uid);
    await setDoc(userDocRef, {
      name,
      email,
      bio,
      birthDate,

      profilePic,
      coverPic,
      checkinNumber,
      location
    });

    console.log("Usuário criado com sucesso:", uid);
    return uid;

  } catch (error: any) {
    console.error("Erro ao criar usuário:", error.message);
    throw error;
  }
};

// Função de validação de e-mail
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.(com|net|org|gov|edu|mil|[a-z]{2,})$/i;
  return emailRegex.test(email);
}