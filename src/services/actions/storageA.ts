import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../../firebase";

// Fazer upload de um arquivo para o Storage
export const uploadFile = async (file: any) => {
    const storageRef = ref(storage, file);

    try {
        await uploadBytes(storageRef, file);
        console.log("Arquivo enviado com sucesso!");
    } catch (error:any) {
        console.error("Erro ao enviar arquivo:", error.message);
    }
};

// Obter a URL de download de um arquivo no Storage
export const getDownloadUrl = async (path: string) => {
    const storageRef = ref(storage, path);

    try {
        const downloadUrl = await getDownloadURL(storageRef);
        console.log("URL de download:", downloadUrl);
    } catch (error:any) {
        console.error("Erro ao obter URL de download:", error.message);
    }
};
