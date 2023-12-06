import { doc, getDoc } from 'firebase/firestore';
import { db, storage } from '../../firebase';
import axios from 'axios';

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

/////////////

const GEONAMES_USERNAME = 'geo_seekr';
const GEONAMES_API_URL = 'http://api.geonames.org/searchJSON';
const fetchLocationSuggestions = async (input: string) => {
  try {
    const randomParam = new Date().getTime();
    const response = await axios.get(GEONAMES_API_URL, {
      params: {
        q: input,
        username: GEONAMES_USERNAME,
        random: randomParam,
      },
    });

    const suggestions = response.data.geonames.map((place: any) => {
      const city = place.name || '';
      const state = place.adminName1 || '';
      const country = place.countryName || '';

      return `${city} - ${state} - ${country}`;
    });

    return suggestions;
  } catch (error) {
    console.error('Erro ao buscar sugestões de localização:', error);
    return [];
  }
};



export default fetchLocationSuggestions;