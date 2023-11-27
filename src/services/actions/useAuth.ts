// useAuth.ts
import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../../firebase';

const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null); // Updated type

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    return () => unsubscribe();
  }, []);

  const signout = async () => {
    try {
      // Implement your sign-out logic here
      // For example: await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return { currentUser, signout };
};

export default useAuth;
