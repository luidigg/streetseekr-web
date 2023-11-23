import { signOut } from "firebase/auth";
import { auth } from "../../firebase";


export const logoutUser = async () => {

  try {
    await signOut(auth);
    console.log('Usuário deslogado com sucesso.');

  } catch (error: any) {
    console.error('Erro ao fazer logout:', error.message);
    throw error;
  }
};
