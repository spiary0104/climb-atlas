/*
 * auth.js — thin wrapper around Supabase Auth (magic link, Google, password).
 * ------------------------------------------------------------
 * Exposes window.auth with the current user and a subscribe/notify pattern so
 * the app (js/main.js) can re-render whenever sign-in state changes, without the app needing
 * to know anything about Supabase directly.
 */

window.auth = (function () {
  let currentUser = null;
  const listeners = [];

  function notify() {
    listeners.forEach(fn => fn(currentUser));
  }

  function onChange(fn) {
    listeners.push(fn);
  }

  async function init() {
    if (!window.sb) return;
    const { data } = await window.sb.auth.getSession();
    currentUser = data.session ? data.session.user : null;
    notify();
    // supabase-js emits INITIAL_SESSION right away and TOKEN_REFRESHED about hourly (and on tab focus). Those are the same
    // person with a new token: refreshing the user object is enough. Listeners (main.js) refetch marks, moderator status
    // and pending work and re-render the page, so they hear only a real sign-in, sign-out or account switch.
    window.sb.auth.onAuthStateChange((_event, session) => {
      const next = session ? session.user : null;
      const changed = (next && next.id) !== (currentUser && currentUser.id);
      currentUser = next;
      if (changed) notify();
    });
  }

  async function signInWithEmail(email) {
    if (!window.sb) throw new Error('Supabase is not configured');
    const { error } = await window.sb.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.href }
    });
    if (error) throw error;
  }

  // For accounts that were given a password in the Supabase dashboard (the app-store reviewer account); the site never sets one.
  async function signInWithPassword(email, password) {
    if (!window.sb) throw new Error('Supabase is not configured');
    const { error } = await window.sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  async function signInWithGoogle() {
    if (!window.sb) throw new Error('Supabase is not configured');
    const { error } = await window.sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.href }
    });
    if (error) throw error;
  }

  async function signOut() {
    if (!window.sb) return;
    await window.sb.auth.signOut();
  }

  return {
    get user() { return currentUser; },
    onChange,
    init,
    signInWithEmail,
    signInWithPassword,
    signInWithGoogle,
    signOut
  };
})();
