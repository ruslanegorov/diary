import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyDJf3vXrO2_63j0b-YZnsFcNxW1GFd9N6I',
  authDomain: 'diary-6a9b6.firebaseapp.com',
  databaseURL:
    'https://diary-6a9b6-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'diary-6a9b6',
  storageBucket: 'diary-6a9b6.firebasestorage.app',
  messagingSenderId: '622593025304',
  appId: '1:622593025304:web:3921006991af205cbc6a6d',
  measurementId: 'G-RLBN6QD71C',
};

initializeApp(firebaseConfig);

if (import.meta.env.DEV) {
  const auth = getAuth();
  const db = getDatabase();
  const { connectAuthEmulator } = await import('firebase/auth');
  const { connectDatabaseEmulator } = await import('firebase/database');
  connectAuthEmulator(auth, 'http://localhost:9099');
  connectDatabaseEmulator(db, 'localhost', 9000);
}
