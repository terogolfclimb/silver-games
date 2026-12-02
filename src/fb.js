// Firebase-kerros (window.FB): possun saldo ja admin-kirjautuminen. Käännetään: npm run build → fb.js
import { initializeApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator, doc, onSnapshot, setDoc, deleteDoc, getDoc, getDocs, collection, serverTimestamp } from 'firebase/firestore';
import { getAuth, connectAuthEmulator, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink, signOut } from 'firebase/auth';

const app = initializeApp({
  apiKey: 'AIzaSyBG-SroT3-ZZd6ersMYXJl87_8L7Z4F2Ek',
  authDomain: 'silvergamebook.firebaseapp.com',
  projectId: 'silvergamebook',
  storageBucket: 'silvergamebook.firebasestorage.app',
  messagingSenderId: '72627869131',
  appId: '1:72627869131:web:e4ea6c3e6af7d43feed24e',
});
const db = getFirestore(app), auth = getAuth(app);
auth.languageCode = 'fi';
if (location.hostname === 'localhost' && new URLSearchParams(location.search).has('emu')) {
  connectFirestoreEmulator(db, 'localhost', 8080);
  connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
}
const low = e => String(e || '').trim().toLowerCase();
let user = null, isAdmin = false;
const userCbs = [];
const emitUser = () => userCbs.forEach(cb => cb({ email: user && user.email, admin: isAdmin }));

onAuthStateChanged(auth, async u => {
  user = u; isAdmin = false;
  if (u && u.email) {
    try { isAdmin = (await getDoc(doc(db, 'admins', low(u.email)))).exists(); } catch (e) { isAdmin = false; }
  }
  emitUser();
});

window.FB = {
  onUser(cb) { userCbs.push(cb); cb({ email: user && user.email, admin: isAdmin }); },
  onPossu(year, cb) { return onSnapshot(doc(db, 'possu', String(year)), s => cb(s.exists() ? s.data() : null), () => cb(null)); },
  setPossu(year, saldo) {
    return setDoc(doc(db, 'possu', String(year)), { saldo: Math.floor(saldo), pvm: new Date().toISOString().slice(0, 10), by: low(user && user.email), at: serverTimestamp() });
  },
  async admins() { return (await getDocs(collection(db, 'admins'))).docs.map(d => d.id).sort(); },
  addAdmin(email) { return setDoc(doc(db, 'admins', low(email)), { by: low(user && user.email), at: serverTimestamp() }); },
  removeAdmin(email) { return deleteDoc(doc(db, 'admins', low(email))); },
  async google() {
    const p = new GoogleAuthProvider();
    try { await signInWithPopup(auth, p); } catch (e) { if (/popup/.test(e.code || '')) await signInWithRedirect(auth, p); else throw e; }
  },
  async sendLink(email) {
    await sendSignInLinkToEmail(auth, low(email), { url: location.origin + location.pathname + '#admin', handleCodeInApp: true });
    try { localStorage.setItem('sg-linkmail', low(email)); } catch (e) {}
  },
  async finishLink(askEmail) {
    if (!isSignInWithEmailLink(auth, location.href)) return false;
    let email = null; try { email = localStorage.getItem('sg-linkmail'); } catch (e) {}
    if (!email) email = askEmail();
    if (!email) return false;
    await signInWithEmailLink(auth, low(email), location.href);
    try { localStorage.removeItem('sg-linkmail'); } catch (e) {}
    history.replaceState(null, '', location.pathname + '#admin');
    return true;
  },
  signOut() { return signOut(auth); },
};
window.dispatchEvent(new Event('fb-ready'));
