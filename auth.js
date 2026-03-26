import { auth } from './firebase.js';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const provider = new GoogleAuthProvider();

// ================================
// SHOW ERROR
// ================================
function showError(message) {
  const errorBox = document.getElementById('auth-error');
  if (errorBox) {
    errorBox.textContent = message;
    errorBox.style.display = 'block';
  }
}

// ================================
// LOGIN
// ================================
const loginBtn = document.getElementById('login-btn');
if (loginBtn) {
  loginBtn.addEventListener('click', async () => {
    const email    = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
      showError('Please fill in all fields.');
      return;
    }

    try {
      loginBtn.textContent = 'Signing in...';
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = 'app.html';
    } catch (error) {
      loginBtn.textContent = 'Sign In';
      showError(getFriendlyError(error.code));
    }
  });
}

// ================================
// SIGNUP
// ================================
const signupBtn = document.getElementById('signup-btn');
if (signupBtn) {
  signupBtn.addEventListener('click', async () => {
    const name     = document.getElementById('fullname').value.trim();
    const email    = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!name || !email || !password) {
      showError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      showError('Password must be at least 6 characters.');
      return;
    }

    try {
      signupBtn.textContent = 'Creating account...';
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      window.location.href = 'app.html';
    } catch (error) {
      signupBtn.textContent = 'Create My Account';
      showError(getFriendlyError(error.code));
    }
  });
}

// ================================
// GOOGLE SIGN IN
// ================================
const googleBtn = document.getElementById('google-btn');
if (googleBtn) {
  googleBtn.addEventListener('click', async () => {
    try {
      await signInWithPopup(auth, provider);
      window.location.href = 'app.html';
    } catch (error) {
      showError(getFriendlyError(error.code));
    }
  });
}

// ================================
// FRIENDLY ERROR MESSAGES
// ================================
function getFriendlyError(code) {
  const errors = {
    'auth/user-not-found':      'No account found with this email.',
    'auth/wrong-password':      'Incorrect password. Try again.',
    'auth/email-already-in-use':'An account with this email already exists.',
    'auth/invalid-email':       'Please enter a valid email address.',
    'auth/weak-password':       'Password should be at least 6 characters.',
    'auth/too-many-requests':   'Too many attempts. Please try again later.',
    'auth/popup-closed-by-user':'Google sign-in was cancelled.',
  };
  return errors[code] || 'Something went wrong. Please try again.';
}