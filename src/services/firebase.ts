import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth, signInAnonymously } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');
export const storage = getStorage(app);
export const auth = getAuth(app);

// Sign in anonymously to authenticate requests (e.g. for Firebase Storage rules or Firestore rules)
if (typeof window !== 'undefined') {
  signInAnonymously(auth).then((userCred) => {
    console.log('Signed in anonymously as:', userCred.user.uid);
  }).catch((err) => {
    console.error('Error with anonymous sign-in:', err);
  });
}
