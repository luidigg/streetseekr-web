import { db } from "../../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

// Função de login
export const loginUser = async (username: string, password: string) => {
    try {
        // Verifica se o usuário existe no banco de dados Firestore
        const usersCollection = collection(db, 'users');
        const userQuery = query(usersCollection, where('username', '==', username));
        const userSnapshot = await getDocs(userQuery);

        if (userSnapshot.empty) {
            // Se não encontrar o usuário, a conta não existe
            return { error: 'Conta não encontrada.' };
        }

        // Obtém os dados do usuário encontrado
        const userData = userSnapshot.docs[0].data();

        // Verifica se a senha fornecida coincide com a senha armazenada
        if (userData.password !== password) {
            return { error: 'Senha inválida.' };
        }

        // Se o login for bem-sucedido, você pode retornar informações adicionais se desejar
        // Por exemplo, você pode retornar o ID do usuário ou outros detalhes do usuário
        const userId = userSnapshot.docs[0].id;
        return { success: true, userId };
    } catch (error: any) {
        // Se ocorrer algum erro durante o login, trate-o aqui
        console.error('Erro ao fazer login:', error.message);
        return { error: 'Erro ao fazer login.' };
    }
};