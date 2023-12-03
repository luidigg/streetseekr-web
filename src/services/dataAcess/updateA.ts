import { updateDoc, doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase";

export const updateUser = async (
    uid: string,
    name: string,
    bio: string,
    birthDate: Date,
    location: string,
    profilePic?: string,
    coverPic?: string,
) => {
    try {
        // Atualiza as informações do usuário no Firestore
        const userDocRef = doc(db, 'users', uid);

        // Fetch the current data from the database
        const userDocSnapshot = await getDoc(userDocRef);

        if (userDocSnapshot.exists()) {
            const userData = userDocSnapshot.data();

            // Compare the new values with the current values
            const updatedData: any = {};
            if (name && name !== userData.name) updatedData.name = name;
            if (bio && bio !== userData.bio) updatedData.bio = bio;
            if (birthDate && birthDate !== userData.birthDate) updatedData.birthDate = birthDate;
            if (profilePic && profilePic !== userData.profilePic) updatedData.profilePic = profilePic;
            if (coverPic && coverPic !== userData.coverPic) updatedData.coverPic = coverPic;
            if (location && location !== userData.location) updatedData.location = location;

            // Perform the update only if there are changes
            if (Object.keys(updatedData).length > 0) {
                await updateDoc(userDocRef, updatedData);
                console.log("Dados do usuário atualizados com sucesso:", uid);
            } else {
                console.log("Nenhum dado para atualizar:", uid);
            }
        } else {
            console.log("Usuário não encontrado:", uid);
        }
    } catch (error: any) {
        console.error("Erro ao atualizar dados do usuário:", error.message);
        throw error;
    }
};


// Função de validação de e-mail
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|net|org|gov|edu|mil|[a-z]{2,})$/i;
    return emailRegex.test(email);
}