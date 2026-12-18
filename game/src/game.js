'use strict';
/* Tidebound Sigils — an original card duel against the Drowned Cartographer.
   Spend Tide to summon sigil-beasts, chain cards of one sigil so each new
   arrival grows +1/+1, break through Guard beasts, and take the foe's life
   from 24 to 0 before the sea takes yours. Mouse and keyboard, no network,
   every name, picture (inline SVG) and sound (WebAudio) made for this table. */

const SIGILS = {
  wave:  { icon: '≋', label: 'Wave' },
  ember: { icon: '✦', label: 'Ember' },
  leaf:  { icon: '❧', label: 'Leaf' },
  stone: { icon: '◆', label: 'Stone' },
};

/* Creature art: one small hand-drawn SVG beast per card, keyed by `art`. */
const ART = {
  eel:    '<path d="M8 44 Q26 18 44 38 T82 30" stroke="#14606f" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="78" cy="30" r="8" fill="#14606f"/><circle cx="81" cy="27" r="2.4" fill="#fff"/><path d="M30 30 l6-12 6 12M52 34 l6-12 6 12" fill="#37b6c9"/>',
  crab:   '<ellipse cx="45" cy="42" rx="22" ry="14" fill="#b84a2b"/><circle cx="38" cy="36" r="3" fill="#fff"/><circle cx="52" cy="36" r="3" fill="#fff"/><circle cx="16" cy="26" r="10" fill="#d96a3f"/><circle cx="74" cy="26" r="10" fill="#d96a3f"/><path d="M26 52 l-12 8M34 55 l-8 9M64 52 l12 8M56 55 l8 9" stroke="#b84a2b" stroke-width="5" stroke-linecap="round"/>',
  heron:  '<path d="M30 58 Q28 30 52 22 Q70 16 78 8 L64 26 Q76 34 66 46 Q50 62 30 58Z" fill="#e8f0ea"/><path d="M78 8 L90 14 L66 20Z" fill="#e3b959"/><circle cx="62" cy="20" r="2.6" fill="#173f4a"/><path d="M40 58 L38 70M52 58 L54 70" stroke="#e3b959" stroke-width="4" stroke-linecap="round"/>',
  whale:  '<path d="M6 40 Q30 14 62 22 Q86 28 84 42 Q70 58 38 56 Q12 54 6 40Z" fill="#2a6b8a"/><path d="M84 42 L92 28 Q96 44 88 52Z" fill="#2a6b8a"/><circle cx="24" cy="38" r="3" fill="#fff"/><path d="M40 22 q-2-12 6-16M50 21 q2-12 10-14" stroke="#bdf1fb" stroke-width="4" fill="none" stroke-linecap="round"/>',
  fox:    '<path d="M22 16 L38 30 Q45 24 52 30 L68 16 L64 44 Q56 62 45 64 Q34 62 26 44Z" fill="#d96a2e"/><path d="M26 44 Q34 62 45 64 Q56 62 64 44 Q54 52 45 52 Q36 52 26 44Z" fill="#fbe3c2"/><circle cx="36" cy="40" r="3" fill="#2c1c10"/><circle cx="54" cy="40" r="3" fill="#2c1c10"/><path d="M42 52 h6 l-3 5Z" fill="#2c1c10"/>',
  imp:    '<circle cx="45" cy="40" r="20" fill="#a83e22"/><path d="M30 26 Q20 8 34 14 Q28 22 34 28M60 26 Q70 8 56 14 Q62 22 56 28" fill="#e3b959"/><circle cx="38" cy="38" r="3.4" fill="#ffd98a"/><circle cx="52" cy="38" r="3.4" fill="#ffd98a"/><path d="M36 50 Q45 57 54 50" stroke="#ffd98a" stroke-width="3.4" fill="none" stroke-linecap="round"/>',
  phoenix:'<path d="M45 62 Q30 44 34 28 Q20 34 14 22 Q30 20 38 10 Q40 24 45 28 Q50 24 52 10 Q60 20 76 22 Q70 34 56 28 Q60 44 45 62Z" fill="#e2703a"/><path d="M45 56 Q38 42 45 30 Q52 42 45 56Z" fill="#f6d98a"/><circle cx="45" cy="24" r="2.6" fill="#7a2c10"/>',
  stag:   '<path d="M30 66 Q26 40 45 34 Q64 40 60 66Z" fill="#7a5a34"/><path d="M36 36 Q22 30 20 12 M36 36 Q30 22 36 10M54 36 Q68 30 70 12 M54 36 Q60 22 54 10" stroke="#5d4226" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="39" cy="48" r="3" fill="#241708"/><circle cx="51" cy="48" r="3" fill="#241708"/><ellipse cx="45" cy="58" rx="5" ry="4" fill="#3a2a14"/>',
  tortoise:'<path d="M14 52 Q18 26 45 24 Q72 26 76 52Z" fill="#5d7d43"/><path d="M30 30 l10 10-10 10M50 30 l10 10-10 10M40 24 v28" stroke="#3e5a2c" stroke-width="3.4" fill="none"/><circle cx="82" cy="46" r="8" fill="#8aa86b"/><circle cx="85" cy="44" r="2" fill="#22331a"/><rect x="10" y="52" width="72" height="7" rx="3.5" fill="#476335"/>',
  moth:   '<ellipse cx="28" cy="34" rx="20" ry="13" fill="#a9cc8a" transform="rotate(-24 28 34)"/><ellipse cx="62" cy="34" rx="20" ry="13" fill="#a9cc8a" transform="rotate(24 62 34)"/><ellipse cx="30" cy="54" rx="15" ry="10" fill="#7fb069" transform="rotate(20 30 54)"/><ellipse cx="60" cy="54" rx="15" ry="10" fill="#7fb069" transform="rotate(-20 60 54)"/><rect x="41" y="24" width="8" height="38" rx="4" fill="#3e5a2c"/><circle cx="28" cy="32" r="4" fill="#f6d98a"/><circle cx="62" cy="32" r="4" fill="#f6d98a"/>',
  golem:  '<rect x="28" y="26" width="34" height="36" rx="8" fill="#8a7350"/><rect x="34" y="8" width="22" height="20" rx="6" fill="#a98a5f"/><circle cx="41" cy="18" r="2.8" fill="#f6d98a"/><circle cx="50" cy="18" r="2.8" fill="#f6d98a"/><rect x="12" y="30" width="14" height="30" rx="7" fill="#77603f"/><rect x="64" y="30" width="14" height="30" rx="7" fill="#77603f"/><path d="M34 40 h22M34 50 h14" stroke="#5d4a2e" stroke-width="4" stroke-linecap="round"/>',
  owl:    '<ellipse cx="45" cy="40" rx="24" ry="27" fill="#6d5a8a"/><circle cx="35" cy="34" r="9" fill="#efe6f7"/><circle cx="55" cy="34" r="9" fill="#efe6f7"/><circle cx="35" cy="34" r="4" fill="#241733"/><circle cx="55" cy="34" r="4" fill="#241733"/><path d="M41 46 h8 l-4 6Z" fill="#e3b959"/><path d="M26 18 l8 6M64 18 l-8 6" stroke="#4c3d63" stroke-width="5" stroke-linecap="round"/>',
  wave:   '<path d="M6 54 Q22 30 38 48 T70 44 T88 50" stroke="#14606f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M10 34 Q26 14 42 30 T76 28" stroke="#37b6c9" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="80" cy="18" r="5" fill="#bdf1fb"/><circle cx="64" cy="10" r="3.6" fill="#bdf1fb"/>',
  flame:  '<path d="M45 6 Q58 26 66 40 Q72 58 45 66 Q18 58 24 40 Q28 28 36 20 Q36 32 42 36 Q40 20 45 6Z" fill="#e2703a"/><path d="M45 34 Q54 44 52 54 Q45 62 38 54 Q36 44 45 34Z" fill="#f6d98a"/>',
  bloom:  '<circle cx="45" cy="22" r="11" fill="#e88bb0"/><circle cx="28" cy="36" r="11" fill="#e88bb0"/><circle cx="62" cy="36" r="11" fill="#e88bb0"/><circle cx="45" cy="38" r="9" fill="#f6d98a"/><path d="M45 48 V68M45 58 Q32 54 28 44M45 62 Q58 58 62 48" stroke="#4c7a3d" stroke-width="5" fill="none" stroke-linecap="round"/>',
  bell:   '<path d="M45 10 a24 24 0 0 1 24 24 l4 14 H17 l4-14 a24 24 0 0 1 24-24Z" fill="#d9b45b"/><circle cx="45" cy="56" r="7" fill="#a97e2c"/><path d="M32 24 q-6 8-5 18" stroke="#f6d98a" stroke-width="5" fill="none" stroke-linecap="round"/>',
};

/* cost, attack, health, sigil, keywords, spell effect */
const CARDS = [
  { id:'eel',    name:'Glass Eel',          cost:1, atk:2, hp:1, sigil:'wave',  art:'eel',    text:'Swift. It is gone before the ripple closes.', swift:true },
  { id:'crab',   name:'Harbour Crab',       cost:2, atk:1, hp:4, sigil:'wave',  art:'crab',   text:'Guard. Holds the pier against anything.', guard:true },
  { id:'heron',  name:'Mist Heron',         cost:3, atk:3, hp:3, sigil:'wave',  art:'heron',  text:'It fishes in water that is not there yet.' },
  { id:'whale',  name:'Bell Whale',         cost:6, atk:6, hp:7, sigil:'wave',  art:'whale',  text:'Guard. The harbour bell rings inside it.', guard:true },
  { id:'fox',    name:'Cinder Fox',         cost:2, atk:3, hp:2, sigil:'ember', art:'fox',    text:'Swift. Nine tails, all of them lit.', swift:true },
  { id:'imp',    name:'Lantern Imp',        cost:1, atk:1, hp:2, sigil:'ember', art:'imp',    text:'It lights lamps nobody asked for.' },
  { id:'phoenix',name:'Ash Phoenix',        cost:5, atk:5, hp:4, sigil:'ember', art:'phoenix',text:'Swift. Burns politely, then again.', swift:true },
  { id:'stag',   name:'Thorn Stag',         cost:4, atk:4, hp:5, sigil:'leaf',  art:'stag',   text:'Guard. The forest walks behind it.', guard:true },
  { id:'tortoise',name:'Old Tortoise',      cost:3, atk:2, hp:6, sigil:'leaf',  art:'tortoise',text:'Guard. Older than the chart, and smug.', guard:true },
  { id:'moth',   name:'Moon Moth',          cost:2, atk:2, hp:3, sigil:'leaf',  art:'moth',   text:'It navigates by a moon that sank.' },
  { id:'golem',  name:'Chart Golem',        cost:5, atk:4, hp:8, sigil:'stone', art:'golem',  text:'Guard. Folded from a map of itself.', guard:true },
  { id:'owl',    name:'Ink Owl',            cost:3, atk:3, hp:2, sigil:'stone', art:'owl',    text:'Swift. It reads the dark fluently.', swift:true },
  { id:'surge',  name:'Ninth Surge',        cost:3, sigil:'wave',  art:'wave',   text:'Spell: deal 3 damage to the foe.', spell:'bolt' },
  { id:'kindle', name:'Kindle the Wick',    cost:2, sigil:'ember', art:'flame',  text:'Spell: your beasts gain +1 attack.', spell:'rally' },
  { id:'bloom',  name:'Salt Bloom',         cost:2, sigil:'leaf',  art:'bloom',  text:'Spell: restore 5 life.', spell:'heal' },
  { id:'bell',   name:'Toll the Deep Bell', cost:4, sigil:'stone', art:'bell',   text:'Spell: draw 2 cards, gain 10 Renown.', spell:'draw' },
];
const byId = Object.fromEntries(CARDS.map(c => [c.id, c]));
const DECK_RECIPE = ['eel','eel','crab','crab','heron','heron','whale','fox','fox','imp','imp','phoenix',
  'stag','tortoise','tortoise','moth','moth','golem','owl','owl','surge','surge','kindle','bloom','bell'];

/* Deterministic RNG so ?seed= screenshots always stage the same table. */
let rngState = 1;
function seedRng(n) { rngState = (n >>> 0) || 1; }
function rand() { rngState = (rngState * 1664525 + 1013904223) >>> 0; return rngState / 4294967296; }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

let uid = 0;
function makeBeast(card, bonus) {
  return { uid: ++uid, card, atk: card.atk + bonus, hp: card.hp + bonus, maxHp: card.hp + bonus,
           guard: !!card.guard, ready: !!card.swift, sick: !card.swift };
}
function freshSide() {
  return { life: 24, tide: 3, tideMax: 3, deck: shuffle(DECK_RECIPE.slice()), hand: [], board: [] };
}

const G = { me: null, foe: null, turn: 'title', round: 1, renown: 0, chainSigil: null, chain: 0,
            selected: null, busy: false, sound: true, stats: { played: 0, slain: 0, bestChain: 0 } };
const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---- sound: tiny WebAudio chimes, created on first user gesture ---- */
let audio = null;
function tone(freq, dur, type, gain) {
  if (!G.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.08, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch (e) { /* sound is decoration; never break the game for it */ }
}
const sfx = {
  play: () => { tone(523, .16); setTimeout(() => tone(784, .2), 70); },
  chain: n => tone(659 + n * 90, .22, 'triangle', .1),
  hit: () => tone(160, .18, 'sawtooth', .06),
  hurt: () => tone(110, .3, 'sawtooth', .08),
  win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .34, 'triangle', .1), i * 140)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, .4, 'triangle', .09), i * 170)),
};

function log(msg) { $('log').textContent = msg; }

function cardEl(card, opts) {
  opts = opts || {};
  const el = document.createElement('div');
  el.className = 'card ' + card.sigil + (card.spell ? ' spell' : '');
  el.innerHTML =
    '<div class="cost">' + card.cost + '</div>' +
    '<div class="sigil" title="' + SIGILS[card.sigil].label + ' sigil">' + SIGILS[card.sigil].icon + '</div>' +
    '<div class="art"><svg viewBox="0 0 90 72" aria-hidden="true">' + ART[card.art] + '</svg></div>' +
    '<div class="name">' + card.name + '</div>' +
    '<div class="kind">' + SIGILS[card.sigil].label + (card.spell ? ' spell' : ' beast') + '</div>' +
    '<div class="text">' + card.text + '</div>' +
    (opts.key ? '<div class="key">key ' + opts.key + '</div>' : '');
  return el;
}
function beastEl(beast, mine) {
  const el = cardEl(beast.card);
  el.dataset.uid = beast.uid;
  if (beast.guard) el.classList.add('guard');
  if (mine && beast.ready && G.turn === 'me' && !G.busy) el.classList.add('ready');
  if (mine && beast.sick) el.classList.add('sick');
  if (G.selected === beast.uid) el.classList.add('selected');
  const atk = document.createElement('div'); atk.className = 'atk'; atk.textContent = beast.atk; atk.title = 'Attack';
  const hp = document.createElement('div'); hp.className = 'hp' + (beast.hp < beast.maxHp ? ' hurt' : '');
  hp.textContent = beast.hp; hp.title = 'Health';
  el.append(atk, hp);
  if (mine) el.addEventListener('click', () => pickAttacker(beast));
  else el.addEventListener('click', () => attackTarget(beast));
  if (!mine && G.selected !== null) el.classList.add('targetable');
  return el;
}

function render() {
  const me = G.me, foe = G.foe;
  $('my-life').textContent = Math.max(0, me.life);
  $('foe-life').textContent = Math.max(0, foe.life);
  $('my-tide').textContent = me.tide + '/' + me.tideMax;
  $('foe-tide').textContent = foe.tide + '/' + foe.tideMax;
  $('tide-gems').textContent = '◆'.repeat(me.tide) + '◇'.repeat(Math.max(0, me.tideMax - me.tide));
  $('my-deck').textContent = me.deck.length;
  $('foe-deck').textContent = foe.deck.length;
  $('my-score').textContent = G.renown;
  $('foe-hand').innerHTML = foe.hand.map(() => '<div class="card-back">≋</div>').join('');
  const fb = $('foe-board'); fb.innerHTML = ''; foe.board.forEach(b => fb.appendChild(beastEl(b, false)));
  const mb = $('my-board'); mb.innerHTML = ''; me.board.forEach(b => mb.appendChild(beastEl(b, true)));
  const hand = $('hand'); hand.innerHTML = '';
  me.hand.forEach((id, i) => {
    const card = byId[id];
    const el = cardEl(card, { key: i + 1 });
    if (card.cost > me.tide || G.turn !== 'me' || G.busy) el.classList.add('unaffordable');
    if (!card.spell) {
      const a = document.createElement('div'); a.className = 'atk'; a.textContent = card.atk;
      const h = document.createElement('div'); h.className = 'hp'; h.textContent = card.hp;
      el.append(a, h);
    }
    el.addEventListener('click', () => playCard(i));
    hand.appendChild(el);
  });
  $('turn-banner').textContent = G.turn === 'me' ? 'Your turn · round ' + G.round
    : G.turn === 'foe' ? 'The Cartographer moves…' : 'Tidebound Sigils';
  $('end-turn').disabled = G.turn !== 'me' || G.busy;
  $('chain-pips').textContent = G.chain ? SIGILS[G.chainSigil].icon.repeat(Math.min(G.chain, 6)) : '';
  $('chain-text').textContent = G.chain > 1 ? SIGILS[G.chainSigil].label + ' ×' + G.chain + ' (+' + (G.chain - 1) + '/+' + (G.chain - 1) + ')'
    : G.chain === 1 ? SIGILS[G.chainSigil].label + ' ×1' : '—';
  $('foe-portrait').classList.toggle('targetable', G.selected !== null && !G.foe.board.some(b => b.guard));
}

function draw(side, n) {
  for (let i = 0; i < n; i++) {
    if (side.deck.length === 0) { side.life -= 2; log('An empty deck bites: 2 fatigue damage.'); }
    else if (side.hand.length < 8) side.hand.push(side.deck.pop());
  }
}

function applySpell(side, foeSide, card, mine) {
  if (card.spell === 'bolt') { foeSide.life -= 3; if (mine) G.renown += 15; log(card.name + ' crashes over the ' + (mine ? 'Cartographer' : 'table') + ' for 3.'); sfx.hit(); }
  if (card.spell === 'rally') { side.board.forEach(b => b.atk += 1); log('Every ' + (mine ? 'allied' : 'enemy') + ' beast kindles: +1 attack.'); }
  if (card.spell === 'heal') { side.life = Math.min(30, side.life + 5); log('Salt Bloom restores 5 life.'); }
  if (card.spell === 'draw') { draw(side, 2); if (mine) G.renown += 10; log('The deep bell tolls: two cards drawn.'); }
}

/* Play hand card i for the human. Chain: same sigil as the previous card
   played this turn grows the chain; a beast arrives with +(chain-1)/+(chain-1). */
function playCard(i) {
  if (G.turn !== 'me' || G.busy) return;
  const card = byId[G.me.hand[i]];
  if (!card || card.cost > G.me.tide) { log('Not enough Tide for ' + (card ? card.name : 'that') + '.'); return; }
  if (!card.spell && G.me.board.length >= 5) { log('Your side of the table is full (5 beasts).'); return; }
  G.me.hand.splice(i, 1);
  G.me.tide -= card.cost;
  G.chain = (G.chainSigil === card.sigil) ? G.chain + 1 : 1;
  G.chainSigil = card.sigil;
  G.stats.bestChain = Math.max(G.stats.bestChain, G.chain);
  G.stats.played++;
  const bonus = G.chain - 1;
  if (bonus > 0) { G.renown += bonus * 10; sfx.chain(G.chain); }
  if (card.spell) applySpell(G.me, G.foe, card, true);
  else {
    const beast = makeBeast(card, bonus);
    G.me.board.push(beast);
    log(card.name + ' takes the table' + (bonus ? ', grown by the ' + SIGILS[card.sigil].label + ' chain (+' + bonus + '/+' + bonus + ')' : '') + '.');
    sfx.play();
    render();
    const el = document.querySelector('#my-board [data-uid="' + beast.uid + '"]');
    if (el) el.classList.add('arriving');
    checkEnd(); return;
  }
  render(); checkEnd();
}

function pickAttacker(beast) {
  if (G.turn !== 'me' || G.busy) return;
  if (!beast.ready) { log(beast.card.name + ' is still shaking off the tide — it attacks next turn.'); return; }
  G.selected = (G.selected === beast.uid) ? null : beast.uid;
  if (G.selected) log(beast.card.name + ' readies its strike. Choose a foe' + (G.foe.board.some(b => b.guard) ? ' — a Guard beast blocks the way.' : ', or the Cartographer himself.'));
  render();
}

function strike(attacker, defenderBeast, defenderSide, mine) {
  attacker.ready = false; attacker.sick = false;
  if (defenderBeast) {
    defenderBeast.hp -= attacker.atk;
    attacker.hp -= defenderBeast.atk;
    log(attacker.card.name + ' strikes ' + defenderBeast.card.name + ' for ' + attacker.atk + '.');
  } else {
    defenderSide.life -= attacker.atk;
    if (mine) G.renown += attacker.atk * 5;
    log(attacker.card.name + ' hits ' + (mine ? 'the Drowned Cartographer' : 'you') + ' for ' + attacker.atk + '!');
    sfx.hurt();
  }
  sfx.hit();
  [G.me, G.foe].forEach(side => {
    side.board = side.board.filter(b => {
      if (b.hp <= 0) { if (side === G.foe) { G.stats.slain++; G.renown += 20; } log(b.card.name + ' dissolves back into the tide.'); return false; }
      return true;
    });
  });
}

function attackTarget(beast) {
  if (G.turn !== 'me' || G.busy || G.selected === null) return;
  const attacker = G.me.board.find(b => b.uid === G.selected);
  if (!attacker) { G.selected = null; render(); return; }
  const guards = G.foe.board.filter(b => b.guard);
  if (guards.length && !beast.guard) { log('A Guard beast stands in the way — strike it first.'); return; }
  G.selected = null;
  const el = document.querySelector('#my-board [data-uid="' + attacker.uid + '"]');
  if (el) el.classList.add('lunging');
  strike(attacker, beast, G.foe, true);
  render(); checkEnd();
}

$('foe-portrait').addEventListener('click', () => {
  if (G.turn !== 'me' || G.busy || G.selected === null) return;
  if (G.foe.board.some(b => b.guard)) { log('A Guard beast shields the Cartographer.'); return; }
  const attacker = G.me.board.find(b => b.uid === G.selected);
  G.selected = null;
  if (attacker) { strike(attacker, null, G.foe, true); render(); checkEnd(); }
});

/* ---- the Cartographer's turn: spend tide greedily, chain when it can,
        trade favourably, otherwise go for the throat ---- */
async function foeTurn() {
  G.busy = true; render();
  await wait(650);
  let guard = 0;
  while (guard++ < 8) {
    const playable = G.foe.hand.map((id, i) => ({ card: byId[id], i }))
      .filter(x => x.card.cost <= G.foe.tide && (x.card.spell || G.foe.board.length < 5))
      .sort((a, b) => (b.card.sigil === G.chainSigil) - (a.card.sigil === G.chainSigil) || b.card.cost - a.card.cost);
    if (!playable.length) break;
    const { card, i } = playable[0];
    G.foe.hand.splice(i, 1); G.foe.tide -= card.cost;
    G.chain = (G.chainSigil === card.sigil) ? G.chain + 1 : 1; G.chainSigil = card.sigil;
    if (card.spell) applySpell(G.foe, G.me, card, false);
    else { G.foe.board.push(makeBeast(card, G.chain - 1)); log('The Cartographer summons ' + card.name + '.'); sfx.play(); }
    render();
    if (checkEnd()) return;
    await wait(620);
  }
  for (const beast of G.foe.board.slice()) {
    if (!beast.ready || beast.hp <= 0) continue;
    const guards = G.me.board.filter(b => b.guard);
    let target = null;
    if (guards.length) target = guards.sort((a, b) => a.hp - b.hp)[0];
    else {
      const killable = G.me.board.filter(b => b.hp <= beast.atk && b.atk >= 3).sort((a, b) => b.atk - a.atk)[0];
      target = killable || null; /* null = straight at the player */
    }
    const el = document.querySelector('#foe-board [data-uid="' + beast.uid + '"]');
    if (el) el.classList.add('lunging-down');
    await wait(320);
    strike(beast, target, G.me, false);
    render();
    if (checkEnd()) return;
    await wait(560);
  }
  G.busy = false;
  startMyTurn();
}

function startMyTurn() {
  G.turn = 'me'; G.round++;
  G.me.tideMax = Math.min(8, G.me.tideMax + (G.round > 2 ? 1 : 0));
  G.me.tide = G.me.tideMax;
  G.chain = 0; G.chainSigil = null; G.selected = null;
  G.me.board.forEach(b => { b.ready = true; b.sick = false; });
  draw(G.me, 1);
  log('Round ' + G.round + '. The tide returns ' + G.me.tideMax + ' strong — play your chain.');
  render(); checkEnd();
}

$('end-turn').addEventListener('click', () => {
  if (G.turn !== 'me' || G.busy) return;
  G.turn = 'foe'; G.selected = null;
  G.foe.tideMax = Math.min(8, G.foe.tideMax + (G.round > 1 ? 1 : 0));
  G.foe.tide = G.foe.tideMax;
  G.chain = 0; G.chainSigil = null;
  G.foe.board.forEach(b => { b.ready = true; b.sick = false; });
  draw(G.foe, 1);
  log('You yield the tide. The Cartographer studies his charts…');
  render();
  foeTurn();
});

function checkEnd() {
  if (G.foe.life <= 0) { endGame(true); return true; }
  if (G.me.life <= 0) { endGame(false); return true; }
  return false;
}

function endGame(won) {
  G.turn = 'over'; G.busy = false; G.selected = null;
  if (won) G.renown += 100 + Math.max(0, G.me.life) * 5;
  render();
  $('ov-kicker').textContent = won ? 'THE NINTH TIDE IS YOURS' : 'THE SEA KEEPS ITS CHARTS';
  $('ov-title').innerHTML = won ? 'Victory' : 'Defeat';
  $('ov-text').innerHTML = (won
    ? 'The Drowned Cartographer folds his impossible charts and bows. The tide, for once, flows your way.'
    : 'Your sigils gutter out one by one. Somewhere below, a bell tolls for another binder.')
    + '<br><br><b>Renown ' + G.renown + '</b> · rounds ' + G.round + ' · cards played ' + G.stats.played
    + ' · beasts dissolved ' + G.stats.slain + ' · best chain ×' + Math.max(1, G.stats.bestChain);
  $('ov-rules').style.display = 'none';
  $('ov-cards').innerHTML = '';
  ['whale', 'phoenix', 'stag'].forEach(id => $('ov-cards').appendChild(cardEl(byId[id])));
  $('ov-button').textContent = 'Duel again';
  $('ov-foot').textContent = 'Press Enter for another duel';
  $('overlay').classList.remove('hidden');
  if (won) sfx.win(); else sfx.lose();
}

function newGame(seed) {
  seedRng(seed == null ? (Date.now() % 2147483647) : seed);
  G.me = freshSide(); G.foe = freshSide();
  G.turn = 'me'; G.round = 1; G.renown = 0; G.chain = 0; G.chainSigil = null;
  G.selected = null; G.busy = false;
  G.stats = { played: 0, slain: 0, bestChain: 0 };
  draw(G.me, 5); draw(G.foe, 5);
  $('overlay').classList.add('hidden');
  log('Round 1. Three Tide in hand — open with a sigil you can chain.');
  render();
}

$('ov-button').addEventListener('click', () => newGame());
$('sound').addEventListener('click', e => {
  G.sound = !G.sound;
  e.currentTarget.textContent = G.sound ? 'Sound on' : 'Sound off';
  e.currentTarget.setAttribute('aria-pressed', String(G.sound));
});

document.addEventListener('keydown', e => {
  if (!$('overlay').classList.contains('hidden')) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); newGame(); }
    return;
  }
  if (e.key >= '1' && e.key <= '7') playCard(Number(e.key) - 1);
  else if (e.key === ' ') { e.preventDefault(); $('end-turn').click(); }
  else if (e.key === 'Escape') { G.selected = null; render(); }
  else {
    const idx = 'qwert'.indexOf(e.key.toLowerCase());
    if (idx >= 0 && G.me.board[idx]) pickAttacker(G.me.board[idx]);
  }
});

/* ---- screenshot staging: ?shot=title|table|win|loss&seed=N plays the real
        rules into a fixed, readable table so shots are honest renders ---- */
function stage(shot, seed) {
  seedRng(seed);
  G.me = freshSide(); G.foe = freshSide();
  G.round = 4; G.renown = 135; G.busy = false; G.selected = null;
  G.stats = { played: 9, slain: 3, bestChain: 3 };
  const put = (side, id, bonus, ready, hurt) => {
    const b = makeBeast(byId[id], bonus); b.ready = ready; b.sick = !ready;
    if (hurt) b.hp -= hurt;
    side.board.push(b); return b;
  };
  put(G.foe, 'tortoise', 0, true, 2);
  put(G.foe, 'fox', 1, true, 0);
  put(G.foe, 'heron', 0, false, 0);
  put(G.me, 'crab', 0, true, 1);
  const eel = put(G.me, 'eel', 2, true, 0);
  put(G.me, 'stag', 1, true, 0);
  G.me.hand = ['phoenix', 'surge', 'moth', 'bloom', 'owl'];
  G.foe.hand = ['golem', 'imp', 'kindle', 'eel'];
  G.me.deck = G.me.deck.slice(0, 13); /* round 4: cards already drawn and played */
  G.foe.deck = G.foe.deck.slice(0, 11);
  G.me.life = 17; G.foe.life = 14;
  G.me.tideMax = 5; G.me.tide = 5; G.foe.tideMax = 5; G.foe.tide = 1;
  G.chainSigil = 'wave'; G.chain = 3;
  G.turn = 'me';
  if (shot === 'title') {
    G.turn = 'title';
    $('ov-cards').innerHTML = '';
    ['whale', 'phoenix', 'stag'].forEach(id => $('ov-cards').appendChild(cardEl(byId[id])));
    render();
    log('The tide is listening.');
    return;
  }
  $('overlay').classList.add('hidden');
  if (shot === 'table') {
    G.selected = eel.uid;
    render();
    log('Glass Eel, grown by a Wave chain ×3, readies its strike — a Guard tortoise blocks the Cartographer.');
    return;
  }
  if (shot === 'win') { G.foe.life = 0; G.me.life = 11; render(); endGame(true); return; }
  if (shot === 'loss') { G.me.life = 0; G.foe.life = 9; G.renown = 85; render(); endGame(false); return; }
  render();
}

const params = new URLSearchParams(location.search);
if (params.has('shot')) stage(params.get('shot'), Number(params.get('seed') || 7));
else {
  seedRng(7);
  G.me = freshSide(); G.foe = freshSide(); G.turn = 'title';
  draw(G.me, 5); draw(G.foe, 5);
  ['whale', 'phoenix', 'stag'].forEach(id => $('ov-cards').appendChild(cardEl(byId[id])));
  render();
}
