import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { QuizScore } from '../types';
import { INITIAL_LEADERBOARD_SCORES } from '../data';

// Determine if the environment has real Firebase initialized
let app;
export let db: any = null;
export let isRealFirebase = false;

if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "") {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId || "(default)");
    isRealFirebase = true;
    console.info("🔥 Firestore connection initialized with cloud configurations.");
  } catch (error) {
    console.error("Failed to initialize Live Firebase SDK:", error);
  }
}

// Simulated Local Storage Key
const SIMULATED_COLLECTION_KEY = 'majhriya_bseb_firestore_leaderboard';

// Initialize Simulated database if empty
if (!localStorage.getItem(SIMULATED_COLLECTION_KEY)) {
  localStorage.setItem(SIMULATED_COLLECTION_KEY, JSON.stringify(INITIAL_LEADERBOARD_SCORES));
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
  };
}

// Firestore Error Handler as specified in Skill Guidelines
function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: 'simulated_bseb_uid_1',
      email: 'student@majhriyabseb.in'
    },
    operationType,
    path
  };
  console.error('[Safety] Firestore Error captured: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Fetches top scorers from Firestore database, ensuring it only displays the top 10 students.
 * First tries live Firestore container query, falling back to simulated localStorage.
 */
export async function fetchTopScorers(subjectLimit: string = 'all'): Promise<QuizScore[]> {
  const path = 'leaderboard';
  if (isRealFirebase && db) {
    try {
      const colRef = collection(db, path);
      // Sort by score (descending) then by speed/secondsSpent (ascending)
      const q = query(
        colRef, 
        orderBy('score', 'desc'), 
        orderBy('secondsSpent', 'asc'), 
        limit(15) // fetch slightly more to allow client filter if needed
      );
      const querySnapshot = await getDocs(q);
      const scores: QuizScore[] = [];
      querySnapshot.forEach((doc) => {
        scores.push({ id: doc.id, ...doc.data() } as QuizScore);
      });
      
      let filtered = scores;
      if (subjectLimit !== 'all') {
        filtered = scores.filter(s => s.subject.toLowerCase() === subjectLimit.toLowerCase());
      }
      return filtered.slice(0, 10); // STRICT CAP: ONLY TOP 10 STUDENTS
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }

  // Consistent simulated fallback:
  try {
    const rawData = localStorage.getItem(SIMULATED_COLLECTION_KEY);
    let allScores: QuizScore[] = rawData ? JSON.parse(rawData) : [...INITIAL_LEADERBOARD_SCORES];

    if (subjectLimit !== 'all') {
      allScores = allScores.filter(s => s.subject.toLowerCase() === subjectLimit.toLowerCase());
    }

    // Sort: score Descending, secondsSpent Ascending (faster is better)
    return allScores
      .sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }
        return a.secondsSpent - b.secondsSpent;
      })
      .slice(0, 10); // STRICT CAP: ONLY TOP 10 STUDENTS
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

/**
 * Submits the completed quiz score to Firestore.
 */
export async function submitQuizScore(newScore: Omit<QuizScore, 'id'>): Promise<QuizScore> {
  const path = 'leaderboard';
  const newRecord: QuizScore = {
    ...newScore,
    id: `score-${Date.now()}`
  };

  if (isRealFirebase && db) {
    try {
      const colRef = collection(db, path);
      const docRef = await addDoc(colRef, newRecord);
      newRecord.id = docRef.id;
      return newRecord;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }

  // Simulating write activity
  try {
    const rawData = localStorage.getItem(SIMULATED_COLLECTION_KEY);
    let allScores: QuizScore[] = rawData ? JSON.parse(rawData) : [...INITIAL_LEADERBOARD_SCORES];

    // Check if score with same phone and subject already exists, and save high performance
    const existingIndex = allScores.findIndex(s => s.phone === newRecord.phone && s.subject === newRecord.subject);
    if (existingIndex > -1) {
      const previous = allScores[existingIndex];
      if (newRecord.score > previous.score || (newRecord.score === previous.score && newRecord.secondsSpent < previous.secondsSpent)) {
        allScores[existingIndex] = newRecord;
      }
    } else {
      allScores.push(newRecord);
    }

    localStorage.setItem(SIMULATED_COLLECTION_KEY, JSON.stringify(allScores));
    return newRecord;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    return newRecord;
  }
}
