import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  query,
  where,
  orderBy,
  serverTimestamp,
  addDoc,
} from 'firebase/firestore';
import { db } from './config';
import type {
  WeeklyStatus,
  WeeklyStatusFormData,
  User,
  Project,
} from '../types';
import {
  generateDocumentId,
  getWeekStart,
  getWeekEnd,
} from '../utils/weekUtils';

// ==================== Weekly Status ====================

/**
 * Create or update a weekly status document.
 * Uses setDoc with merge to handle both create and update.
 */
export async function saveWeeklyStatus(
  userId: string,
  userName: string,
  statusDate: string,
  formData: WeeklyStatusFormData
): Promise<void> {
  const docId = generateDocumentId(userId, statusDate);
  const docRef = doc(db, 'weekly_status', docId);

  const existingDoc = await getDoc(docRef);
  const isUpdate = existingDoc.exists();

  const data: Partial<WeeklyStatus> = {
    userId,
    userName,
    statusDate,
    weekStart: getWeekStart(statusDate),
    weekEnd: getWeekEnd(statusDate),
    tasksPerformed: formData.tasksPerformed.filter((e) => e.text.trim()),
    challengesFaced: formData.challengesFaced.filter((e) => e.text.trim()),
    nextWeekPlans: formData.nextWeekPlans.filter((e) => e.text.trim()),
    syncCallTopics: formData.syncCallTopics.filter((e) => e.text.trim()),
    updatedAt: serverTimestamp() as any,
  };

  if (!isUpdate) {
    data.createdAt = serverTimestamp() as any;
  }

  await setDoc(docRef, data, { merge: true });
}

/**
 * Get a user's status for a specific date.
 */
export async function getStatusByUserAndDate(
  userId: string,
  statusDate: string
): Promise<WeeklyStatus | null> {
  const docId = generateDocumentId(userId, statusDate);
  const docRef = doc(db, 'weekly_status', docId);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return docSnap.data() as WeeklyStatus;
}

/**
 * Get all statuses for a specific status date (for weekly view).
 */
export async function getStatusesByDate(
  statusDate: string
): Promise<WeeklyStatus[]> {
  const q = query(
    collection(db, 'weekly_status'),
    where('statusDate', '==', statusDate),
    orderBy('userName', 'asc')
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => doc.data() as WeeklyStatus);
}

// ==================== Users ====================

/**
 * Get a user's profile.
 */
export async function getUserProfile(uid: string): Promise<User | null> {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return { uid, ...docSnap.data() } as User;
}

/**
 * Get all users (for the weekly view table headers).
 */
export async function getAllUsers(): Promise<User[]> {
  const q = query(collection(db, 'users'), orderBy('name', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ uid: doc.id, ...doc.data() } as User));
}

// ==================== Projects ====================

/**
 * Get all projects for autocomplete.
 */
export async function getProjects(): Promise<Project[]> {
  const q = query(collection(db, 'projects'), orderBy('name', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as Project)
  );
}

/**
 * Add a new project to the shared list.
 */
export async function addProject(
  name: string,
  createdBy: string
): Promise<string> {
  const docRef = await addDoc(collection(db, 'projects'), {
    name,
    createdBy,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}
