// Lisää ADMIN_EMAILS-salaisuuden sähköpostit admins-kokoelmaan (julkaisussa, palvelutilin oikeuksin).
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
const list = String(process.env.ADMIN_EMAILS || '').split(/[,\s]+/).map(e => e.trim().toLowerCase()).filter(e => e.includes('@'));
if (!list.length) { console.log('ADMIN_EMAILS puuttuu, ei lisättäviä'); process.exit(0); }
initializeApp({ credential: applicationDefault(), projectId: 'silvergamebook' });
const db = getFirestore();
for (const e of list) {
  const ref = db.collection('admins').doc(e);
  if (!(await ref.get()).exists) { await ref.set({ by: 'julkaisu', at: FieldValue.serverTimestamp() }); console.log('admin lisätty'); }
}
console.log('adminit kunnossa:', list.length);
