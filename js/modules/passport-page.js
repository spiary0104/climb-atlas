// /me/passport (DESIGN.md sec. 11.3): the stat line, one stamp per city (most recent first) and the recent check-ins;
// tapping a stamp filters the rows to that city; between them the badges, earned or still to earn. Empty: the traveller and "Your first stamp is one check-in away."
// Markup is stamp-html.js (pure); rules are passport.js (pure).
import { t } from './i18n.js';
import { openAuthModal } from './auth-ui.js';
import { loadCheckins } from './checkin.js';
import { loadMyCommunity } from './community.js';
import { loadSessions } from './logbook.js';
import { badges, cityKey, passportStats, stamps, statsLine } from './passport.js';
import { pageSkeletonHtml } from './page-html.js';
import { refreshPage, registerView, setPageTitle, currentRoute } from './router.js';
import { gymPath } from './slug.js';
import { niceDate, passportPageHtml } from './stamp-html.js';
import { appState } from './state.js';

const ROW_LIMIT = 60;
const EXTRAS_WAIT = 2500;   // ms the page waits for the log and the contributions (two of the badges) after the check-ins
let filter = '';
let asked = null;           // the account whose log and contributions this visit asked for: a failed read is not repeated
let loading = null;         // the account being loaded: other re-renders meanwhile keep the skeleton instead of a half-loaded page

// The log (new top grade) and the contribution counts (first contribution), for two of the badges.
function loadExtras(){
  const reads = [];
  if(!appState.sessionsReady) reads.push(loadSessions());
  if(!appState.myCommunity) reads.push(loadMyCommunity().then(c => { appState.myCommunity = c; }));
  return Promise.all(reads).catch(err => console.warn('Badge data unavailable', err));
}
const showAgain = user => { if(window.auth.user === user && currentRoute() && currentRoute().name === 'passport') refreshPage(); };

// Approved gyms and edits; null when they could not be read (community.js leaves points null then).
const contributionCount = c => c && c.points !== null ? (Number(c.gyms) || 0) + (Number(c.edits) || 0) : null;

function enter(params, view){
  setPageTitle(t('me.passport'));
  if(!appState.loaded){ view.innerHTML = pageSkeletonHtml(); return; }
  if(!window.auth.user){ view.innerHTML = passportPageHtml({ signedIn: false }); return; }
  const user = window.auth.user;
  if(loading === user.id){ view.innerHTML = pageSkeletonHtml(); return; }
  const needExtras = (asked !== user.id || !appState.checkinsLoaded) && (!appState.sessionsReady || !appState.myCommunity);
  if(!appState.checkinsLoaded || needExtras){
    view.innerHTML = pageSkeletonHtml();
    asked = loading = user.id;
    let late = false;
    const extras = needExtras ? loadExtras().then(() => { if(late) showAgain(user); }) : null;
    const checkins = appState.checkinsLoaded ? null : loadCheckins();
    Promise.all([checkins, Promise.race([extras, new Promise(done => setTimeout(done, extras ? EXTRAS_WAIT : 0, 'late'))])])
      .then(([, r]) => { late = r === 'late'; if(loading === user.id) loading = null; showAgain(user); });
    return;
  }
  const spotById = new Map(appState.spots.map(s => [s.id, s]));
  const all = stamps(appState.checkins, spotById);
  if(filter && !all.some(s => s.key === filter)) filter = '';
  const rows = appState.checkins
    .map(c => ({ c, g: spotById.get(c.spot_id) }))
    .filter(x => x.g && (!filter || cityKey(x.g) === filter))
    .slice(0, ROW_LIMIT)
    .map(({ c, g }) => ({ g, ctx: { href: gymPath(g), city: g.suburb, date: niceDate(c.checked_at), note: c.note || '' } }));
  const current = all.find(s => s.key === filter);
  view.innerHTML = passportPageHtml({
    signedIn: true,
    stats: statsLine(passportStats(appState.checkins, spotById)),
    stamps: all,
    badges: badges(appState.checkins, spotById, { sessions: appState.sessionsReady ? appState.sessions : null, contributions: contributionCount(appState.myCommunity) }),
    rows,
    filter,
    filterLabel: current ? current.city : '',
  });
}

export function initPassportPage(){
  registerView('passport', { enter, leave(){ filter = ''; asked = null; } });
  document.getElementById('view').addEventListener('click', (e) => {
    const r = currentRoute();
    if(!r || r.name !== 'passport') return;
    const cityBtn = e.target.closest('[data-passport-city]');
    if(cityBtn){ const k = cityBtn.dataset.passportCity; filter = k && k !== filter ? k : ''; refreshPage(); return; }
    if(e.target.closest('[data-page-action="sign-in"]')) openAuthModal();
  });
}
