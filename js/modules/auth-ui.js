// Sign-in widget + sign-in modal (the auth session itself is window.auth, js/auth.js).
import { t, th } from './i18n.js';
import { appState } from './state.js';
import { showToast } from './utils.js';

// --- auth UI ---
const accountSlot = document.getElementById('accountSlot');
const authModalBackdrop = document.getElementById('authModalBackdrop');
const authStatus = document.getElementById('authStatus');
const authEmailInput = document.getElementById('authEmail');
const authPasswordInput = document.getElementById('authPassword');
const authModeBtn = document.getElementById('authModeBtn');
const authPasswordField = document.getElementById('authPasswordField');
const authSubmitBtn = document.getElementById('authSubmitBtn');

// Signed in: the default avatar (the deer head) opens /me. Signed out: a "Sign in" text button (sec. 6.4).
export function renderAuthUI(user){
  accountSlot.innerHTML = user
    ? `<button type="button" class="avatar-btn" data-nav="me" aria-label="${th('auth.avatarAria')}"><span class="avatar mascot mascot--avatar" aria-hidden="true"><img src="assets/mascot/head.svg" alt=""></span></button>`
    : `<button type="button" class="btn btn-tertiary" id="topSignInBtn">${th('auth.signIn')}</button>`;
  updateMarksFilterAvailability();
}

// Saved/Climbed filters need an account: signing out switches them off (the chip row re-renders from appState on the
// render() that follows every auth change; tapping those chips while signed out opens sign-in, filters.js).
function updateMarksFilterAvailability(){
  if(!window.auth.user){ appState.showClimbedOnly = false; appState.showBookmarkedOnly = false; }
}

function setStatus(text, kind){
  authStatus.textContent = text;
  authStatus.className = kind ? `auth-status ${kind}` : 'auth-status';
}

// Keeps data-i18n in step, so a language switch translates the current label.
function setLabel(btn, key){
  btn.dataset.i18n = key;
  btn.textContent = t(key);
}

// The dialog opens on the emailed link. The password field is for the few accounts that have one (app-store reviewers).
function setPasswordMode(on){
  authPasswordField.hidden = !on;
  setLabel(authSubmitBtn, on ? 'auth.signIn' : 'auth.sendLink');
  setLabel(authModeBtn, on ? 'auth.useLink' : 'auth.usePassword');
  authPasswordInput.value = '';
  authPasswordInput.removeAttribute('aria-invalid');
  setStatus('');
}

function invalidField(input, message){
  setStatus(message, 'err');
  input.setAttribute('aria-invalid', 'true');
  input.focus();
}

// The typed address, or null after showing what is wrong with it.
function readEmail(){
  const email = authEmailInput.value.trim();
  if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    invalidField(authEmailInput, email ? t('auth.badEmail') : t('auth.enterEmail'));
    return null;
  }
  authEmailInput.removeAttribute('aria-invalid');
  return email;
}

async function sendLink(email){
  try{
    await window.auth.signInWithEmail(email);
    setStatus(t('auth.checkEmail'), 'ok');
  }catch(err){
    setStatus(t('auth.sendFailed'), 'err');
    console.error(err);
  }
}

async function signInWithPassword(email){
  if(!authPasswordInput.value){ invalidField(authPasswordInput, t('auth.enterPassword')); return; }
  authPasswordInput.removeAttribute('aria-invalid');
  try{
    await window.auth.signInWithPassword(email, authPasswordInput.value);
    closeAuthModal();
  }catch(err){
    setStatus(t(err && err.code === 'invalid_credentials' ? 'auth.wrongPassword' : 'auth.passwordFailed'), 'err');
    console.error(err);
  }
}

async function submitAuth(){
  if(authSubmitBtn.disabled) return;
  const email = readEmail();
  if(!email) return;
  authSubmitBtn.disabled = true;
  await (authPasswordField.hidden ? sendLink(email) : signInWithPassword(email));
  authSubmitBtn.disabled = false;
}

export function openAuthModal(){
  if(!window.sb){ showToast(t('common.notConfigured')); return; }
  setPasswordMode(false);
  authEmailInput.value = '';
  authEmailInput.removeAttribute('aria-invalid');
  authModalBackdrop.classList.remove('hidden');
}
export function closeAuthModal(){
  authModalBackdrop.classList.add('hidden');
  authPasswordInput.value = '';
}

export function initAuthUI(){
  accountSlot.addEventListener('click', (e)=>{ if(e.target.closest('#topSignInBtn')) openAuthModal(); });
  document.getElementById('authCancelBtn').addEventListener('click', closeAuthModal);
  authModalBackdrop.addEventListener('click', (e)=>{
    if(e.target === authModalBackdrop) closeAuthModal();
  });

  document.getElementById('googleSignInBtn').addEventListener('click', async ()=>{
    try{
      await window.auth.signInWithGoogle();
    }catch(err){
      setStatus(t('auth.googleFailed'), 'err');
      console.error(err);
    }
  });

  authModeBtn.addEventListener('click', ()=>{
    const on = authPasswordField.hidden;
    setPasswordMode(on);
    (on && authEmailInput.value.trim() ? authPasswordInput : authEmailInput).focus();
  });
  authSubmitBtn.addEventListener('click', submitAuth);
  authPasswordInput.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') submitAuth(); });
}
