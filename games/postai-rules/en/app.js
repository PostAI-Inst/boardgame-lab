import { campaign } from './content/campaign.js';
import { cases } from './content/cases.js';
import { sources, cities, extraSeeds, designNotes } from './content/research.js';
import { createState, getNode, getEnding, inspect, choose, availableChoice, requirementFailures, sanitizeState, STAT_LIMITS } from '../engine.js';
const STAT_LABELS = {time:'Time', care:'Care', trust:'Trust'};
import { mountScene } from '../scene.js';

const $ = s => document.querySelector(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const paragraphs = values => (Array.isArray(values) ? values : values ? [values] : []).map(p => `<p>${esc(p)}</p>`).join('');
const icon = (name, cls = '') => {
  const paths = {
    home:'<path d="M3 11 12 3l9 8M5 9v12h5v-7h4v7h5V9"/>',
    archive:'<path d="M4 4h16v4H4zM6 8v13h12V8M9 12h6M9 16h6"/>',
    book:'<path d="M12 6C8 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-6-1-10 2Zm0 0v15"/>',
    city:'<path d="M3 21V9h6v12M9 21V3h8v18M17 21V12h4v9M6 12v2M12 7h2M12 11h2M12 15h2M1 21h22"/>',
    research:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 10h6M10 7v6"/>',
    settings:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3"/><circle cx="16" cy="17" r="3"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    sound:'<path d="m3 9 4 0 5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    pin:'<circle cx="12" cy="10" r="3"/><path d="M19 10c0 6-7 12-7 12S5 16 5 10a7 7 0 0 1 14 0Z"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
  };
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
};
const stories = [campaign, ...cases];
const findStory = id => stories.find(s => s.id === id) || campaign;
const storageKey = 'postai-life-protocols-v1';
let storageAvailable = true;
let vault = { saves:{}, completed:{}, settings:{ motion:!matchMedia('(prefers-reduced-motion: reduce)').matches, largeText:false }, active:campaign.id };
try {
  const raw = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (raw && typeof raw === 'object') {
    for (const story of stories) {
      const save = sanitizeState(raw.saves?.[story.id], story);
      if (save) vault.saves[story.id] = save;
      vault.completed[story.id] = (Array.isArray(raw.completed?.[story.id]) ? raw.completed[story.id] : []).filter(id => story.endings.some(e => e.id === id));
    }
    vault.settings.motion = typeof raw.settings?.motion === 'boolean' ? raw.settings.motion : vault.settings.motion;
    vault.settings.largeText = raw.settings?.largeText === true;
    vault.active = findStory(raw.active).id;
  }
} catch { storageAvailable = false; }

let view = 'home';
let story = findStory(vault.active);
let sceneHandle = null;
let toastTimer;
let archiveFilter = 'all';
let archiveQuery = '';
let cityId = cities[0]?.id;
let researchTab = 'sources';
let notebookTab = 'evidence';
let handbookOpen = false;
let soundOn = false;
let audioGraph = null;
let lastEcho = '';
const app = $('#app');
const dialog = $('#dialog');
const getState = () => vault.saves[story.id];
const persist = () => {
  try { localStorage.setItem(storageKey, JSON.stringify(vault)); storageAvailable = true; }
  catch { storageAvailable = false; }
};
const toast = text => {
  $('#toast').textContent = text;
  $('#toast').classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 4200);
};
const completeCount = () => Object.values(vault.completed).filter(a => a?.length).length;
const closeDialog = () => { if (dialog.open) dialog.close(); };
function showDialog(title, content, className = '') {
  dialog.className = className;
  dialog.innerHTML = `<div class="dialog-top"><span class="eyebrow">Life After AI / Field log</span><button class="icon-button" data-action="close-dialog" aria-label="Close">${icon('close')}</button></div><h2 id="dialog-title">${esc(title)}</h2>${content}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function shell(content) {
  const navItems = [['home','home','Home'],['cases','archive','Cases'],['handbook','book','Notes'],['cities','city','Cities'],['research','research','Research']];
  app.innerHTML = `<aside class="rail"><button class="brand-mark" data-action="nav" data-view="home" aria-label="Life After AI home"><span>P</span><i>AI</i></button><nav aria-label="Main navigation">${navItems.map(([id,ic,label]) => `<button class="rail-item ${view === id || view === 'play' && id === 'home' ? 'active' : ''}" data-action="nav" data-view="${id}" ${view === id ? 'aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></button>`).join('')}</nav><button class="rail-item rail-settings" data-action="settings">${icon('settings')}<span>Settings</span></button></aside><div class="workspace"><header class="topbar"><a class="wordmark" href="#home" data-action="nav" data-view="home">Post-AI Institute</a><div class="topbar-right"><a class="language" lang="zh" hreflang="zh" href="../${esc(location.hash)}">中文</a><span class="connection"><i></i>${view === 'play' ? (storageAvailable ? 'Autosaved locally' : 'Storage unavailable · Export save') : 'Life Protocols / Pilot 1.0'}</span><button class="icon-button sound-button ${soundOn ? 'on' : ''}" data-action="sound" aria-label="${soundOn ? 'Mute ambience' : 'Enable ambience'}" aria-pressed="${soundOn}">${icon('sound')}</button></div></header><main id="main" tabindex="-1">${content}</main><footer class="site-footer"><span>Post-AI · 100,000 Futures</span><span>${storageAvailable ? 'Saved in this browser' : 'Storage unavailable. Export your save'} <i>/</i> No account or analytics</span></footer></div>`;
}

function render({focus = false} = {}) {
  sceneHandle?.destroy(); sceneHandle = null;
  document.documentElement.classList.toggle('large-text', vault.settings.largeText);
  document.documentElement.classList.toggle('reduced-motion', !vault.settings.motion);
  if (view === 'play' && !getState()) { view = 'home'; }
  const renders = { home:renderHome, play:renderPlay, cases:renderCases, handbook:renderHandbook, cities:renderCities, research:renderResearch };
  shell((renders[view] || renderHome)());
  const container = $('.scene-canvas');
  if (container) {
    const node = view === 'play' ? getNode(story, getState()) : null;
    sceneHandle = mountScene(container, { scene:container.dataset.scene || 'district', chapter:node?.chapter || 1, reducedMotion:!vault.settings.motion });
  }
  if (focus) $('#main').focus({preventScroll:true});
  document.title = view === 'play' ? `${getState()?.endingId ? 'Your ending' : getNode(story,getState())?.title || story.title} · Life After AI` : 'Life After AI · I’m Still Here';
}

function sceneMarkup(scene = 'district', extra = '', className = '') {
  return `<div class="scene-stage ${className}"><div class="scene-canvas" data-scene="${esc(scene)}" aria-hidden="true"></div><div class="scene-grain" aria-hidden="true"></div>${extra}</div>`;
}

function renderHome() {
  const save = vault.saves[campaign.id];
  const progress = save ? save.endingId ? 'One timeline complete' : `Chapter ${getNode(campaign, save)?.chapter || 1} · ${getNode(campaign, save)?.chapterTitle || ''}` : '';
  const overlays = `<div class="scene-location">${icon('pin')}<div><strong>Chengwan</strong><small>CHENGWAN / 2041</small></div></div><div class="floating-note note-one"><span class="tiny-label">Relocation system</span><div>Family <b>All present</b></div><div>Location <em>Pending</em></div><i class="scanline"></i></div><div class="floating-note note-two"><span class="tiny-label">Protocol 01</span><p>Services arrived.<br>Check the people.</p></div><div class="scene-coordinate">31° N · Summer moves<br><span>Care / Housing / Heat recovery</span></div>`;
  return `<section class="home-hero"><div class="hero-copy"><div class="edition"><span class="status-dot"></span>An interactive mystery of everyday life in 2041</div><h1>Life <span>After AI<span class="title-dot">.</span></span></h1><p class="hero-premise">The city says everyone’s home.<br><strong>Your brother’s chair is empty.</strong></p><p class="hero-description">Your home can talk. Your neighborhood can rebuild itself. Follow an extra dinner into a district marked vacant. Find your brother and decide who the city will care for.</p><div class="hero-actions"><button class="button primary large" data-action="start" data-story="${esc(campaign.id)}">${save && !save.endingId ? 'Resume investigation' : save?.endingId ? 'View my ending' : 'Enter Chengwan'}<span class="button-mark">${icon('spark')}</span></button><button class="text-button" data-action="how-to">How to play</button></div>${save ? `<p class="resume-note">${icon('clock')} ${esc(progress)} <button data-action="restart" data-story="${esc(campaign.id)}">Restart</button></p>` : '<p class="resume-note">Campaign · 40–60 min · Resume anytime</p>'}<div class="hero-meta"><div><b>06</b><span>Chapters</span></div><div><b>12</b><span>Cases</span></div><div><b>39</b><span>Endings</span></div></div></div>${sceneMarkup('district', overlays, 'hero-scene')}</section><section class="home-bottom"><div class="featured-story"><span class="section-number">STORY 01</span><div><span class="eyebrow">Main story</span><h2>I’m Still Here</h2><p>His agent moved. His care duties stayed behind.<br>Can you find him before the heat wave hits?</p></div><button class="button subtle" data-action="nav" data-view="cases">Browse cases ${icon('archive')}</button></div><div class="quote-strip"><span>A rule once saved someone.</span><p>When its terms expire,<br>who gets left outside?</p><small>Investigate · Decide · Rewrite</small></div></section>`;
}

function statMarkup(state) {
  return `<div class="resources" aria-label="Resources">${Object.entries(STAT_LABELS).map(([key,label]) => `<div class="resource ${state.stats[key] <= 2 ? 'low' : ''}"><div><span>${label}</span><b>${state.stats[key]}<small> / ${STAT_LIMITS[key]}</small></b></div><span class="resource-track"><i style="width:${state.stats[key]/STAT_LIMITS[key]*100}%"></i></span></div>`).join('')}</div>`;
}
function effectsMarkup(effects = {}) {
  return Object.entries(STAT_LABELS).filter(([key]) => effects[key]).map(([key,label]) => `<span class="effect ${effects[key] < 0 ? 'negative' : 'positive'}">${label} ${effects[key] > 0 ? '+' : ''}${effects[key]}</span>`).join('');
}
function unmetText(choice, state) {
  return requirementFailures(choice.requires, state).map(r => r.type === 'evidence' ? `Find “${story.evidence.find(e => e.id === r.id)?.title || 'field evidence'}”` : r.type === 'stat' ? `${STAT_LABELS[r.id]} ≥ ${r.value}` : 'Requires an earlier choice or relationship').join(', ');
}
function renderPlay() {
  const state = getState();
  if (state.endingId) return renderEnding();
  const node = getNode(story, state);
  const total = story.id === campaign.id ? 6 : 2;
  const chapter = node.chapter || (story.nodes.indexOf(node)+1);
  const found = (node.hotspots || []).filter(h => state.inspected.includes(`${node.id}:${h.id}`)).length;
  const activeRules = story.rules.filter(r => state.rules.includes(r.id)).slice(-2);
  const overlays = `<div class="scene-location">${icon('pin')}<div><strong>${esc(node.location)}</strong><small>${esc(node.timeLabel || 'Relocation pending')}</small></div></div><div class="scene-hint"><span class="status-dot"></span>Select a marker to investigate <b>${found}/${node.hotspots?.length || 0}</b></div>${(node.hotspots || []).map((h,i) => `<button class="hotspot ${state.inspected.includes(`${node.id}:${h.id}`) ? 'inspected' : ''}" style="--x:${Number(h.x)||30+i*20}%;--y:${Number(h.y)||45}%" data-action="inspect" data-id="${esc(h.id)}" aria-label="Inspect ${esc(h.label)}"><span class="hotspot-dot">${state.inspected.includes(`${node.id}:${h.id}`) ? icon('check') : '+'}</span><span class="hotspot-label">${esc(h.label)}</span></button>`).join('')}<div class="scene-caption"><span>Scene ${String(story.nodes.indexOf(node)+1).padStart(2,'0')}</span><p>${esc(node.chapterTitle || story.subtitle)}</p></div>`;
  const echoes = (node.echoes || []).filter(e => state.flags.includes(e.flag));
  return `<section class="play-heading"><div><button class="breadcrumb" data-action="nav" data-view="${story.id === campaign.id ? 'home' : 'cases'}">${story.id === campaign.id ? 'Campaign' : 'Cases'}</button><span class="breadcrumb-separator">/</span><strong>${esc(story.title)}</strong></div><div class="chapter-track" aria-label="Chapter ${chapter} of ${total}">${Array.from({length:total},(_,i) => `<span class="${i+1 <= chapter ? 'current' : ''}">${String(i+1).padStart(2,'0')}</span>`).join('')}</div><button class="button notebook-button" data-action="notebook">${icon('book')}Field notes <span>${state.evidence.length + state.rules.length}</span></button></section><div class="play-grid"><section class="investigation-panel" aria-label="Interactive scene">${sceneMarkup(node.scene || story.scene || 'district', overlays, 'game-scene')}<div class="field-rules"><div class="field-rules-heading"><span class="eyebrow">Known rules</span><button class="text-button" data-action="notebook" data-tab="rules">Open notes</button></div>${activeRules.length ? activeRules.map(r => `<button class="field-rule" data-action="rule" data-id="${esc(r.id)}"><span>${esc(String(r.number || story.rules.indexOf(r)+1).padStart(2,'0'))}</span><p>${esc(r.text)}</p>${icon('book')}</button>`).join('') : '<p class="empty-field">Inspect a marker to learn where the rules apply.</p>'}</div></section><section class="narrative-panel" aria-label="Story and choices"><div class="narrative-scroll"><div class="eyebrow chapter-eyebrow">Chapter ${String(chapter).padStart(2,'0')} <span>·</span> ${esc(node.chapterTitle || story.subtitle)}</div><h1 class="node-title">${esc(node.title)}</h1><div class="story-prose">${paragraphs(node.paragraphs)}</div>${(node.dialogue || []).map(d => `<blockquote class="dialogue"><span>${esc(d.speaker)}</span><p>${esc(d.text)}</p></blockquote>`).join('')}${echoes.map(e => `<div class="story-echo">${icon('spark')}<p>${esc(e.text)}</p></div>`).join('')}${lastEcho ? `<details class="last-echo"><summary>Earlier consequences</summary><p>${esc(lastEcho)}</p></details>` : ''}<div class="choice-heading"><span class="eyebrow">Your next move</span><small>Choices autosave</small></div><div class="choices">${node.choices.map((c,i) => { const available = availableChoice(c,state); return `<button class="choice ${available ? '' : 'locked'}" data-action="choose" data-id="${esc(c.id)}" ${available ? '' : 'disabled'}><span class="choice-index">${available ? String(i+1).padStart(2,'0') : icon('lock')}</span><span class="choice-content"><strong>${esc(c.label)}</strong><span class="choice-hint">${esc(c.hint)}</span><span class="choice-effects">${effectsMarkup(c.effects)}</span>${!available ? `<span class="requirement">${esc(unmetText(c,state))}</span>` : ''}</span></button>`; }).join('')}</div></div>${statMarkup(state)}<p class="resource-note">Resources affect choices. Zero won’t end the story.</p></section></div>`;
}

function renderEnding() {
  const state = getState(); const ending = getEnding(story,state);
  const completed = vault.completed[story.id] || [];
  return `<section class="ending-page"><div class="ending-top"><span class="eyebrow">Timeline recorded</span><span class="completion-badge">${completed.length} / ${story.endings.length} endings</span></div><div class="ending-layout"><div class="ending-art">${sceneMarkup(story.id === campaign.id ? 'district' : story.scene || 'archive', `<div class="ending-art-label"><span>Your choices remain</span><b>${String(story.endings.indexOf(ending)+1).padStart(2,'0')}</b></div>`)}<div class="ending-stats">${statMarkup(state)}<p>You inspected ${state.inspected.length} clues and made ${state.decisions.length} choices.</p></div></div><article class="ending-story"><span class="eyebrow">${esc(story.title)} · Case closed</span><h1>${esc(ending.title)}</h1><p class="ending-subtitle">${esc(ending.subtitle)}</p><div class="story-prose">${paragraphs(ending.paragraphs)}</div><div class="ending-tradeoffs"><section><h2>What you kept</h2>${paragraphs(ending.gained)}</section><section><h2>What it cost</h2>${paragraphs(ending.cost)}</section></div>${ending.reflection?.length ? `<div class="reflection-questions">${paragraphs(ending.reflection)}</div>` : ''}<div class="ending-actions"><button class="button primary" data-action="nav" data-view="cases">Another case</button><button class="button" data-action="restart" data-story="${esc(story.id)}">Replay</button><button class="text-button" data-action="notebook" data-tab="journal">Review choices</button></div></article></div><section class="reflection-card"><div><span class="eyebrow">A note to the future</span><h2>How far away does this life feel?</h2><p>Optional. Saved in this browser only.</p></div><form id="reflection-form"><label>How soon?<select name="distance"><option value="">Undecided</option>${[["已经发生","Already here"],["5 年以内","Within 5 years"],["5–15 年","5–15 years"],["更遥远","Further away"],["我希望它永不发生","I hope never"]].map(([value,label]) => `<option value="${value}" ${state.reflection?.distance === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label><label>What mattered most?<select name="priority"><option value="">Undecided</option>${[["人的自主权","Personal autonomy"],["照护的连续性","Continuity of care"],["所有人的基本保障","Basic security for all"],["真实与可申诉的记录","Accurate records open to appeal"],["共同承担的能力","Shared responsibility"]].map(([value,label]) => `<option value="${value}" ${state.reflection?.priority === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label><button class="button" type="submit">${state.reflection ? 'Update reflection' : 'Save reflection'}</button></form></section></section>`;
}

function renderCases() {
  const filtered = cases.filter(c => (archiveFilter === 'all' || archiveFilter === 'played' && vault.saves[c.id] || archiveFilter === 'unplayed' && !vault.saves[c.id]) && [c.title,c.subtitle,c.theme,c.description].join(' ').includes(archiveQuery));
  return `<section class="collection-page"><div class="page-intro"><div><span class="eyebrow">Archive / Twelve Protocols</span><h1>One of these rules<br><span>is yours.</span></h1><p>Twelve standalone mysteries. Search the scene, learn the limits and decide who pays.<br>Each takes 5–10 minutes. Play in any order.</p></div><div class="archive-counter"><b>${String(cases.filter(c => vault.completed[c.id]?.length).length).padStart(2,'0')}<span>/ 12</span></b><small>Timelines recorded</small></div></div><div class="collection-toolbar"><div class="filter-tabs" aria-label="Filter cases">${[['all','All cases'],['unplayed','Unplayed'],['played','My progress']].map(([id,label]) => `<button data-action="filter" data-filter="${id}" class="${archiveFilter === id ? 'active' : ''}">${label}</button>`).join('')}</div><label class="search-field">${icon('research')}<input id="archive-search" type="search" placeholder="Search by topic or case" value="${esc(archiveQuery)}" aria-label="Search cases"></label></div><div class="case-grid">${filtered.map(c => { const index = cases.indexOf(c); const save = vault.saves[c.id]; return `<article class="case-card scene-${esc(c.scene || 'archive')}"><div class="case-art" aria-hidden="true"><span class="case-symbol">${['◈','⌁','▦','◌','◇','◎','⏣','◷','⌗','▥','◍','❋'][index]}</span><span class="case-number">${String(index+1).padStart(2,'0')}</span><div class="art-grid"></div></div><div class="case-info"><div class="case-meta"><span>${esc(c.theme)}</span><span>${esc(c.era || 'Scenario')}</span></div><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p><div class="case-bottom"><span class="case-tier">${esc(c.tier || 'Extrapolation')} · 3 endings</span><button class="text-button" data-action="start" data-story="${esc(c.id)}">${save?.endingId ? 'View ending' : save ? 'Continue' : 'Open case'} ${icon(save?.endingId ? 'check' : 'archive')}</button></div></div></article>`; }).join('') || '<div class="empty-state"><h2>No matching cases</h2><p>Try another keyword or browse all twelve.</p><button class="button" data-action="clear-filter">Show all</button></div>'}</div></section>`;
}

function renderHandbook() {
  const totalEvidence = stories.reduce((sum,s) => sum+(vault.saves[s.id]?.evidence.length || 0),0);
  const totalRules = stories.reduce((sum,s) => sum+(vault.saves[s.id]?.rules.length || 0),0);
  return `<section class="collection-page handbook-page"><div class="page-intro"><div><span class="eyebrow">Field notes / Protocols</span><h1>Short rules.<br><span>Long lives.</span></h1><p>Every rule has an issuer, a scope and a hidden cost.<br>Your discoveries appear here. Spoilers stay hidden by default.</p></div><div class="handbook-numbers"><span><b>${totalRules}</b> rules</span><span><b>${totalEvidence}</b> clues</span></div></div><div class="handbook-toolbar"><span>${handbookOpen ? 'All rules shown, including spoilers' : 'Only discovered rules shown'}</span><button class="button" data-action="toggle-spoilers">${handbookOpen ? 'Hide spoilers' : 'Reveal all rules (spoilers)'}</button></div>${stories.map(s => { const state = vault.saves[s.id]; const rules = s.rules.filter(r => handbookOpen || state?.rules.includes(r.id)); return rules.length ? `<section class="handbook-section"><div class="section-heading"><h2>${esc(s.title)}</h2><button class="text-button" data-action="start" data-story="${esc(s.id)}">${state ? 'Resume' : 'Play'}</button></div><div class="rule-grid">${rules.map(r => `<article class="rule-card"><span class="rule-number">Rule ${String(r.number || s.rules.indexOf(r)+1).padStart(2,'0')}</span><h3>${esc(r.title)}</h3><p class="rule-text">${esc(r.text)}</p><dl><div><dt>Issued by</dt><dd>${esc(r.issuer)}</dd></div><div><dt>Scope</dt><dd>${esc(r.scope)}</dd></div></dl><details><summary>Why it matters</summary><p>${esc(r.explanation)}</p></details></article>`).join('')}</div></section>` : ''; }).join('') || '<div class="empty-state"><div class="empty-symbol">'+icon('book')+'</div><h2>No notes yet</h2><p>Enter Chengwan and inspect a marker to discover your first rule.</p><button class="button primary" data-action="start" data-story="'+esc(campaign.id)+'">Start investigating</button></div>'}</section>`;
}

function renderCities() {
  const city = cities.find(c => c.id === cityId) || cities[0];
  if (!city) return '<p>City files unavailable.</p>';
  return `<section class="collection-page cities-page"><div class="page-intro"><div><span class="eyebrow">Six cities / Alternative futures</span><h1>Same technology.<br><span>Different lives.</span></h1><p>Six fictional cities explore the gains and costs of different institutions.<br>They are scenarios, separate from the city settings of 100,000 Futures.</p></div></div><div class="city-layout"><div class="city-tabs" role="tablist" aria-label="City models">${cities.map((c,i) => `<button role="tab" id="tab-${esc(c.id)}" aria-selected="${c.id === city.id}" aria-controls="city-detail" data-action="city" data-city="${esc(c.id)}" class="${c.id === city.id ? 'active' : ''}"><span>${String(i+1).padStart(2,'0')}</span><div><strong>${esc(c.name)}</strong><small>${esc(c.subtitle)}</small></div></button>`).join('')}</div><article id="city-detail" class="city-detail" role="tabpanel" aria-labelledby="tab-${esc(city.id)}"><div class="city-map" aria-hidden="true"><div class="city-ring ring-one"></div><div class="city-ring ring-two"></div><div class="city-ring ring-three"></div><span>${icon('city')}</span><i></i><i></i><i></i></div><span class="eyebrow">Everyday life</span><h2>${esc(city.name)}</h2><p class="city-description">${esc(city.description)}</p><div class="city-tradeoffs"><section><h3>What improves</h3>${paragraphs(city.benefit)}</section><section><h3>What gets fragile</h3>${paragraphs(city.risk)}</section></div><blockquote class="city-rule"><span>Local protocol</span><p>${esc(city.rule)}</p></blockquote><div class="city-mechanism"><h3>Behind the rule</h3>${paragraphs(city.mechanism)}<small>${esc(city.sourceNote)}</small></div></article></div></section>`;
}

function renderResearch() {
  let content = '';
  if (researchTab === 'sources') content = `<p class="research-lead">Research informs the mechanisms. Institutions, characters and events are fictional. Each source includes its limits.</p><div class="source-list">${sources.map((s,i) => `<article class="source-card"><span class="source-index">${String(i+1).padStart(2,'0')}</span><div><div class="source-meta">${esc(s.organization)} <span>·</span> ${esc(s.year)}</div><h2><a href="${esc(/^https?:\/\//.test(s.url) ? s.url : '#')}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ${icon('research')}</a></h2><p><strong>Research</strong>${esc(s.findings)}</p><p class="source-boundary"><strong>Limits</strong>${esc(s.boundary)}</p><div class="source-tags">${(s.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div></div></article>`).join('')}</div>`;
  if (researchTab === 'method') {
    const notes = Array.isArray(designNotes) ? designNotes : typeof designNotes === 'object' ? Object.entries(designNotes).map(([title,text])=>({title,text:typeof text==='string'?text:JSON.stringify(text)})) : [{title:'From research to play',text:designNotes}];
    content = `<div class="method-intro"><span class="eyebrow">Evidence / Extrapolation / Speculation</span><h2>A mystery you can live through.</h2><p>Technology, authority and the price of each choice shape what you can do.</p></div><div class="method-grid">${notes.map((n,i) => `<article><span>${String(i+1).padStart(2,'0')}</span><h3>${esc(n.title || 'Design principles')}</h3>${paragraphs(n.text || n.body || n.description || n)}</article>`).join('')}</div><section class="privacy-note"><h3>Your choices</h3><p>A single-player game running in your browser. No account, analytics, server-side gameplay or live AI. Choices, endings and reflections stay in browser storage. Export JSON to switch devices. Hosting still involves ordinary web requests.</p><p>Fiction only. No medical, legal or safety advice.</p></section>`;
  }
  if (researchTab === 'seeds') content = `<p class="research-lead">Six sketches about culture, belief and relationships. These are reading material, separate from the playable cases.</p><div class="seed-grid">${extraSeeds.map((s,i) => `<article class="seed-card"><span class="eyebrow">SEED ${String(i+1).padStart(2,'0')} / ${esc(s.theme)}</span><h2>${esc(s.title)}</h2>${paragraphs(s.description)}<blockquote>${esc(s.rule)}</blockquote></article>`).join('')}</div>`;
  return `<section class="collection-page research-page"><div class="page-intro"><div><span class="eyebrow">Research / Behind the fiction</span><h1>Fiction asks.<br><span>Research informs.</span></h1><p>Infrastructure, institutions, care, memory and agency.<br>Explore the line between evidence and possibility.</p></div></div><div class="filter-tabs research-tabs" aria-label="Research sections">${[['sources','Sources'],['method','Design'],['seeds','Story seeds']].map(([id,label]) => `<button class="${researchTab === id ? 'active' : ''}" data-action="research-tab" data-tab="${id}">${label}</button>`).join('')}</div>${content}</section>`;
}

function startStory(id, reset = false) {
  closeDialog();
  story = findStory(id); vault.active = story.id;
  if (reset || !vault.saves[story.id]) vault.saves[story.id] = createState(story);
  persist(); lastEcho = ''; view = 'play';
  location.hash = `play/${story.id}`;
  render({focus:true}); window.scrollTo(0,0);
}
function navigate(nextView) {
  closeDialog(); view = nextView; lastEcho = '';
  location.hash = nextView;
  render({focus:true}); window.scrollTo(0,0);
}
function showRule(id) {
  const rule = story.rules.find(r => r.id === id);
  if (!rule) return;
  showDialog(rule.title, `<div class="inspection-rule"><span class="rule-number">Rule ${esc(rule.number || story.rules.indexOf(rule)+1)}</span><p>${esc(rule.text)}</p></div><dl class="detail-list"><div><dt>Issued by</dt><dd>${esc(rule.issuer)}</dd></div><div><dt>Scope</dt><dd>${esc(rule.scope)}</dd></div></dl><details class="mechanism-details"><summary>Why this rule exists (spoilers)</summary><p>${esc(rule.explanation)}</p></details><button class="button primary" data-action="close-dialog">Back to scene</button>`);
}
function showNotebook(tab = 'evidence') {
  if (!getState()) { navigate('handbook'); return; }
  notebookTab = tab;
  const state = getState();
  let body = '';
  if (tab === 'evidence') body = story.evidence.filter(e=>state.evidence.includes(e.id)).map(e=>`<article class="notebook-entry"><span class="eyebrow">${esc(e.source)}</span><h3>${esc(e.title)}</h3>${paragraphs(e.body)}</article>`).join('') || '<p class="empty-notebook">No evidence yet. Inspect a marker.</p>';
  if (tab === 'rules') body = story.rules.filter(r=>state.rules.includes(r.id)).map(r=>`<article class="notebook-entry"><span class="eyebrow">${esc(r.issuer)} / ${esc(r.scope)}</span><h3>${esc(r.title)}</h3><p class="rule-text">${esc(r.text)}</p><details><summary>Explanation (spoilers)</summary><p>${esc(r.explanation)}</p></details></article>`).join('') || '<p class="empty-notebook">More rules await discovery.</p>';
  if (tab === 'journal') body = [...state.journal].reverse().map((j,i)=>`<article class="journal-entry"><span>${j.type === 'inspect' ? icon('eye') : icon('spark')}</span><div><small>${esc(story.nodes.find(n=>n.id===j.nodeId)?.location || '')}</small><h3>${esc(j.title)}</h3>${paragraphs(j.text)}</div></article>`).join('') || '<p class="empty-notebook">No actions recorded yet.</p>';
  showDialog(`${story.title} · Field notes`, `<div class="filter-tabs notebook-tabs">${[['evidence',`Evidence ${state.evidence.length}`],['rules',`Rules ${state.rules.length}`],['journal','Journal']].map(([id,label])=>`<button class="${tab===id?'active':''}" data-action="notebook-tab" data-tab="${id}">${label}</button>`).join('')}</div><div class="notebook-entries">${body}</div><div class="notebook-bottom"><button class="button" data-action="export">${icon('download')}Export all saves</button><button class="text-button" data-action="close-dialog">Back to scene</button></div>`, 'wide-dialog');
}
function inspectHotspot(id) {
  try {
    const result = inspect(story,getState(),id);
    vault.saves[story.id] = result.state; persist();
    const h = result.hotspot;
    render();
    const foundEvidence = story.evidence.filter(e=>(h.evidence || []).includes(e.id));
    const foundRules = story.rules.filter(r=>(h.rules || []).includes(r.id));
    showDialog(h.title, `<div class="inspection-prose">${paragraphs(h.text)}</div>${foundEvidence.map(e=>`<div class="evidence-found"><span class="eyebrow">${result.fresh ? 'Added to field notes' : 'Evidence on file'} · ${esc(e.source)}</span><h3>${esc(e.title)}</h3>${e.body === h.text ? '' : paragraphs(e.body)}</div>`).join('')}${foundRules.map(r=>`<div class="inspection-rule"><span class="rule-number">Rule found ${esc(r.number || story.rules.indexOf(r)+1)} / ${esc(r.issuer)}</span><p>${esc(r.text)}</p><small>Scope · ${esc(r.scope)}</small></div>`).join('')}<div class="inspection-bottom"><span>${result.fresh ? effectsMarkup(h.effects) : 'Revisiting costs nothing and grants no extra rewards'}</span><button class="button primary" data-action="close-dialog">Back to scene</button></div>`);
    if (result.fresh) playChime(440);
  } catch (error) { toast(error.message); }
}
function makeChoice(id) {
  try {
    const next = choose(story,getState(),id);
    lastEcho = next.decisions.at(-1)?.echo || '';
    vault.saves[story.id] = next;
    if (next.endingId) vault.completed[story.id] = [...new Set([...(vault.completed[story.id] || []),next.endingId])];
    persist(); render({focus:true});
    if (next.endingId) { window.scrollTo(0,0); playChime(660); }
    else { $('.narrative-scroll')?.scrollTo(0,0); if (innerWidth <= 900) window.scrollTo({top:$('.play-heading').offsetTop,behavior:'instant'}); }
    if (!storageAvailable) toast('Saving blocked. Export your save in Settings.');
  } catch(error) { toast(error.message); }
}
function settingsDialog() {
  showDialog('Settings', `<p class="dialog-lead">Pause, resume or take your timeline with you.</p><div class="settings-list"><label><span><strong>Ambient sound</strong><small>Soft synthesized tones. Off by default.</small></span><input type="checkbox" data-setting="sound" ${soundOn?'checked':''}></label><label><span><strong>Motion</strong><small>Static scenes retain all controls</small></span><input type="checkbox" data-setting="motion" ${vault.settings.motion?'checked':''}></label><label><span><strong>Larger story text</strong><small>For longer reading sessions</small></span><input type="checkbox" data-setting="largeText" ${vault.settings.largeText?'checked':''}></label></div><section class="save-management"><h3>Local saves</h3><p>Stories saved · ${Object.keys(vault.saves).length} / Finished · ${completeCount()}. ${storageAvailable ? 'Saved in this browser only.' : 'Storage unavailable. Export to keep progress.'}</p><div class="button-row"><button class="button" data-action="export">Export save</button><button class="button" data-action="import">Import save</button><input type="file" id="save-input" accept="application/json,.json" hidden></div><button class="text-button danger" data-action="reset-all">Clear local progress</button></section><section class="keyboard-help"><h3>Keyboard</h3><p><kbd>1</kbd>–<kbd>4</kbd> Choose an action <kbd>E</kbd> Open notes <kbd>Esc</kbd> Close</p><p>Use <kbd>Tab</kbd> and <kbd>Enter</kbd> to inspect markers.</p></section>`);
}
function exportSave() {
  const blob = new Blob([JSON.stringify({ format:'postai-life-protocols',version:1,...vault },null,2)],{type:'application/json'});
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href=url; a.download=`Life After AI_Save_${new Date().toISOString().slice(0,10)}.json`; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),5000); toast('Exported. Import through Settings on another device.');
}
async function importSave(file) {
  if (!file) return;
  if (file.size > 2_000_000) { toast('File too large. Choose an exported JSON file.'); return; }
  try {
    const raw = JSON.parse(await file.text());
    if (raw.format !== 'postai-life-protocols' || raw.version !== 1) throw new Error('Unsupported save');
    const incoming = {};
    for (const s of stories) { const state = sanitizeState(raw.saves?.[s.id],s); if (state) incoming[s.id] = state; }
    if (!Object.keys(incoming).length) throw new Error('No valid story progress found');
    pendingImport = {raw,incoming};
    showDialog('Import this timeline?', `<p>Found ${Object.keys(incoming).length} valid stories. Matching progress will be replaced. Other stories stay. Endings merge.</p><div class="button-row"><button class="button primary" data-action="confirm-import">Import</button><button class="button" data-action="settings">Cancel</button></div>`);
  } catch(error) { toast(`Import failed. ${error.message}`); }
}
let pendingImport = null;
async function toggleSound(force) {
  const next = typeof force === 'boolean' ? force : !soundOn;
  if (!next) { await audioGraph?.context.suspend(); soundOn=false; }
  else {
    try {
      if (!audioGraph) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) throw new Error('no audio');
        const context = new AudioContextClass(); const gain = context.createGain(); gain.gain.value=0.018; gain.connect(context.destination);
        [110,164.81,220.4].forEach((f,i)=>{ const osc=context.createOscillator(); const volume=context.createGain(); osc.type='sine'; osc.frequency.value=f; volume.gain.value=i===0?0.65:0.2; osc.connect(volume);volume.connect(gain);osc.start(); });
        audioGraph={context,gain};
      }
      await audioGraph.context.resume(); soundOn=true;
    } catch { soundOn=false; toast('Audio unavailable. You can still play.'); }
  }
  const b=$('.sound-button'); if(b){b.classList.toggle('on',soundOn);b.setAttribute('aria-pressed',String(soundOn));b.setAttribute('aria-label',soundOn?'Mute ambience':'Enable ambience');}
}
function playChime(frequency) {
  if (!soundOn || !audioGraph) return;
  const {context}=audioGraph; const osc=context.createOscillator(); const gain=context.createGain();
  osc.frequency.value=frequency; gain.gain.setValueAtTime(0,context.currentTime); gain.gain.linearRampToValueAtTime(0.03,context.currentTime+0.04); gain.gain.exponentialRampToValueAtTime(0.0001,context.currentTime+0.6); osc.connect(gain); gain.connect(context.destination);osc.start();osc.stop(context.currentTime+0.65);osc.onended=()=>{osc.disconnect();gain.disconnect();};
}

function handleAction(event) {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  event.preventDefault();
  const a = button.dataset.action;
  switch(a) {
    case 'nav': navigate(button.dataset.view); break;
    case 'start': startStory(button.dataset.story); break;
    case 'restart': {
      const s=findStory(button.dataset.story);
      showDialog('Replay this timeline?', `<p>“${esc(s.title)}” will restart. Discovered endings and other stories stay.</p><div class="button-row"><button class="button primary" data-action="confirm-restart" data-story="${esc(s.id)}">Restart</button><button class="button" data-action="close-dialog">Keep progress</button></div>`); break;
    }
    case 'confirm-restart': startStory(button.dataset.story,true); break;
    case 'inspect': inspectHotspot(button.dataset.id); break;
    case 'choose': makeChoice(button.dataset.id); break;
    case 'rule': showRule(button.dataset.id); break;
    case 'notebook': showNotebook(button.dataset.tab || 'evidence'); break;
    case 'notebook-tab': showNotebook(button.dataset.tab); break;
    case 'close-dialog': closeDialog(); break;
    case 'settings': settingsDialog(); break;
    case 'sound': toggleSound(); break;
    case 'filter': archiveFilter=button.dataset.filter; render(); break;
    case 'clear-filter': archiveFilter='all';archiveQuery='';render();break;
    case 'toggle-spoilers': handbookOpen=!handbookOpen;render();break;
    case 'city': cityId=button.dataset.city;render();document.getElementById(`tab-${cityId}`)?.focus({preventScroll:true});break;
    case 'research-tab': researchTab=button.dataset.tab;render();break;
    case 'export': exportSave();break;
    case 'import': $('#save-input')?.click();break;
    case 'confirm-import': {
      if (!pendingImport) break;
      Object.assign(vault.saves,pendingImport.incoming);
      for(const s of stories){const valid=(Array.isArray(pendingImport.raw.completed?.[s.id])?pendingImport.raw.completed[s.id]:[]).filter(id=>s.endings.some(e=>e.id===id));vault.completed[s.id]=[...new Set([...(vault.completed[s.id]||[]),...valid,...(vault.saves[s.id]?.endingId?[vault.saves[s.id].endingId]:[])])];}
      pendingImport=null;persist();closeDialog();render();toast('Save imported.');break;
    }
    case 'reset-all': showDialog('Clear all local progress?', '<p>This permanently deletes progress, endings and reflections in both languages. Export a copy first.</p><div class="button-row"><button class="button" data-action="export">Export first</button><button class="button danger" data-action="confirm-reset">Clear everything</button><button class="button" data-action="settings">Cancel</button></div>');break;
    case 'confirm-reset':vault.saves={};vault.completed={};persist();navigate('home');toast('Local progress cleared.');break;
    case 'how-to':showDialog('How to investigate', '<ol class="guide-steps"><li><strong>Explore the scene</strong><p>Select glowing markers to examine objects, people and records. Clues and rules go into your notes.</p></li><li><strong>Ask who the rule covers</strong><p>Check the issuer, scope, version and people involved. Expand explanations in your notes.</p></li><li><strong>Make a choice</strong><p>Actions change time, care and trust. Relationships and evidence can open new paths. There’s no perfect score.</p></li><li><strong>Live with the consequences</strong><p>Six campaign chapters and twelve two-act cases. Resume anytime. Progress and endings stay in this browser.</p></li></ol><button class="button primary" data-action="start" data-story="'+esc(campaign.id)+'">Start investigating</button>');break;
  }
}
app.addEventListener('click',handleAction);
dialog.addEventListener('click',event=>{ if(event.target===dialog){ const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeDialog(); }else handleAction(event); });
app.addEventListener('input',event=>{
  if(event.target.id==='archive-search'){
    const position=event.target.selectionStart; archiveQuery=event.target.value; render();
    const input=$('#archive-search');input.focus({preventScroll:true});try{input.setSelectionRange(position,position);}catch{}
  }
});
app.addEventListener('submit',event=>{
  if(event.target.id!=='reflection-form')return;event.preventDefault();
  const values=new FormData(event.target);getState().reflection={distance:values.get('distance'),priority:values.get('priority')};persist();toast('Reflection saved locally.');
});
dialog.addEventListener('change',async event=>{
  if(event.target.id==='save-input'){importSave(event.target.files[0]);return;}
  const setting=event.target.dataset.setting;if(!setting)return;
  if(setting==='sound'){await toggleSound(event.target.checked);event.target.checked=soundOn;}
  else{vault.settings[setting]=event.target.checked;persist();render();}
});
document.addEventListener('keydown',event=>{
  if(dialog.open || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input,select,textarea,button,a'))return;
  if(view==='play' && !getState()?.endingId){
    if(event.key.toLowerCase()==='e'){event.preventDefault();showNotebook();}
    const i=Number(event.key)-1;const node=getNode(story,getState());
    if(i>=0&&i<4&&node.choices[i]&&availableChoice(node.choices[i],getState())){event.preventDefault();makeChoice(node.choices[i].id);}
  }
});
document.addEventListener('visibilitychange',()=>{if(audioGraph&&soundOn){if(document.hidden)audioGraph.context.suspend();else audioGraph.context.resume();}});
function readRoute() {
  const route=location.hash.slice(1).split('/');
  if(route[0]==='play'&&stories.some(s=>s.id===route[1])){story=findStory(route[1]);vault.active=story.id;if(!getState())vault.saves[story.id]=createState(story);view='play';persist();}
  else view=['home','cases','handbook','cities','research'].includes(route[0])?route[0]:'home';
}
window.addEventListener('popstate',()=>{readRoute();closeDialog();render({focus:true});});
readRoute();render();
