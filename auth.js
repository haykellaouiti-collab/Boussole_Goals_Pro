// Configure Firebase in firebase-config.js before using Google sign-in.
import { auth } from './firebase-config.js';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';

const login = document.getElementById('dodo-google-login');
const logout = document.getElementById('dodo-logout');
const status = document.getElementById('dodo-auth-status');
const navLoginBtn = document.getElementById('navLoginBtn');
const navAuthLabel = document.getElementById('navAuthLabel');

function setNavLoggedOut() {
    if (navAuthLabel) navAuthLabel.textContent = 'Connexion';
    if (navLoginBtn) {
        navLoginBtn.classList.remove(
            'bg-emerald-100',
            'text-emerald-800',
            'dark:bg-emerald-950',
            'dark:text-emerald-300',
            'border',
            'border-emerald-300',
            'dark:border-emerald-800'
        );
        navLoginBtn.classList.add('bg-brand-600', 'hover:bg-brand-700', 'text-white');
        navLoginBtn.onclick = () => {
            if (login) {
                login.click();
            } else {
                document.getElementById('dodo-account-panel')?.scrollIntoView({ behavior: 'smooth' });
            }
        };
    }
}

function setNavLoggedIn(user) {
    const rawName = (user.displayName || user.email || 'Compte').trim();
    const shortName = rawName.split(/\s+/)[0] || 'Compte';
    if (navAuthLabel) navAuthLabel.textContent = shortName;
    if (navLoginBtn) {
        navLoginBtn.classList.remove('bg-brand-600', 'hover:bg-brand-700', 'text-white');
        navLoginBtn.classList.add(
            'bg-emerald-100',
            'text-emerald-800',
            'dark:bg-emerald-950',
            'dark:text-emerald-300',
            'border',
            'border-emerald-300',
            'dark:border-emerald-800'
        );
        navLoginBtn.onclick = () => {
            document.getElementById('dodo-account-panel')?.scrollIntoView({ behavior: 'smooth' });
        };
    }
}

setNavLoggedOut();

if (auth) {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    login?.addEventListener('click', async () => {
        if (status) status.textContent = 'Opening Google sign-in…';
        try {
            await signInWithPopup(auth, provider);
        } catch (e) {
            if (status) status.textContent = 'Sign-in error: ' + (e.code || e.message);
        }
    });

    logout?.addEventListener('click', async () => {
        try {
            await signOut(auth);
        } catch (e) {
            if (status) status.textContent = 'Sign-out error';
        }
    });

    onAuthStateChanged(auth, (user) => {
        if (user) {
            if (status) {
                status.textContent = 'Signed in as ' + (user.displayName || user.email || 'Google user') + ' — account session active.';
            }
            if (login) login.style.display = 'none';
            if (logout) logout.style.display = 'inline-block';
            setNavLoggedIn(user);
        } else {
            if (status) status.textContent = 'You are not signed in.';
            if (login) login.style.display = 'inline-block';
            if (logout) logout.style.display = 'none';
            setNavLoggedOut();
        }
    });
} else {
    login?.addEventListener('click', () => {
        if (status) status.textContent = 'Firebase setup incomplete. See FIREBASE-SETUP.md.';
    });
}
