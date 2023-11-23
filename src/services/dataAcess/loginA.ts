import { signInWithEmailAndPassword, onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../../firebase";

// Função de login
export const loginUser = async (email: string, password: string): Promise<User | null> => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error: any) {
        console.error("Erro ao fazer login:", error.message);
        throw error;
    }
};

// Função para obter informações do usuário
export const getUserInfo = (): Promise<User | null> => {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            resolve(user);
            unsubscribe(); // Encerra o observador após a primeira chamada para evitar vazamento de memória
        });
    });
};