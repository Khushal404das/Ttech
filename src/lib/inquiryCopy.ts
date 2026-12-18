// The Express/Worker endpoint has already confirmed receipt. If configured,
// make an additional Firestore copy without blocking the confirmation screen.
export async function copyInquiry(data: object) {
  if (!import.meta.env.VITE_FIREBASE_API_KEY || !import.meta.env.VITE_FIREBASE_PROJECT_ID) return;
  try {
    const [{ db }, { addDoc, collection, serverTimestamp }] = await Promise.all([
      import('./firebase'),
      import('firebase/firestore'),
    ]);
    if (db)
      await addDoc(collection(db, 'inquiries'), { ...data, status: 'new', createdAt: serverTimestamp() });
  } catch (err) {
    console.info('Optional inquiry copy skipped', err);
  }
}
