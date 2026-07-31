import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
  type User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  arrayUnion,
  arrayRemove,
  type Firestore,
} from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined);

export {
  signInAnonymously,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  arrayUnion,
  arrayRemove,
};
export type { User };

export interface UserCloudData {
  uid: string;
  displayName?: string;
  email?: string;
  xp?: number;
  streak?: number;
  level?: number;
  profile?: any;
  history?: any;
  quizAttempts?: any;
  completedLessons?: string[];
  bookmarks?: string[];
  accent?: string;
  fontId?: string;
  themeMode?: string;
  chatHistory?: { role: "user" | "model"; text: string; timestamp: number }[];
  updatedAt?: string;
}

/** Sync user state to Firestore if online */
export async function syncUserDataToCloud(uid: string, data: Partial<UserCloudData>) {
  if (!uid) return;
  try {
    const userRef = doc(db, "users", uid);
    await setDoc(
      userRef,
      {
        ...data,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("Firestore sync deferred (offline or permission issue):", err);
  }
}

/** Fetch user data from Firestore */
export async function fetchUserDataFromCloud(uid: string): Promise<UserCloudData | null> {
  if (!uid) return null;
  try {
    const userRef = doc(db, "users", uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data() as UserCloudData;
    }
  } catch (err) {
    console.warn("Could not fetch user data from cloud:", err);
  }
  return null;
}
