'use strict';

/* ───────── Plan: rutina y reglas de progresión ───────── */
// [nombre, series, reps, reps iniciales, descanso s, paso kg, progresionGradual, remate]
// Orden: peso libre primero; máquina, discos o polea para rematar el músculo.
const DAYS = {
  'Push A': [
    ['Press banca con barra', 4, '6-8', 8, 150, 2.5], ['Press inclinado con mancuernas', 3, '8-10', 10, 120, 2],
    ['Press hombro sentado con mancuernas', 3, '8-10', 10, 120, 2], ['Pec deck', 3, '12-15', 12, 75, 2.5, false, true],
    ['Elevaciones laterales con mancuernas', 4, '12-15', 12, 60, 1], ['Tríceps polea sentado', 3, '10-12', 12, 75, 2.5, false, true],
    ['Fondos en máquina', 3, '10-12', 12, 75, 2.5]],
  'Pull A': [
    ['Remo pecho apoyado con mancuernas', 4, '8-10', 10, 120, 2], ['Jalón al pecho', 4, '8-10', 10, 120, 2.5],
    ['Pullover en máquina', 3, '10-12', 12, 90, 2.5, false, true], ['Pájaros pecho apoyado con mancuernas', 3, '12-15', 15, 60, 1],
    ['Encogimientos con mancuernas', 3, '10-12', 12, 60, 2],
    ['Curl con barra Z', 3, '8-12', 10, 75, 2.5], ['Curl martillo sentado', 3, '10-12', 12, 75, 2]],
  'Brazos': [
    ['Press hombro sentado con mancuernas', 3, '8-10', 10, 120, 2], ['Elevaciones laterales con mancuernas', 4, '12-20', 15, 60, 1],
    ['Reverse pec deck', 3, '15', 15, 60, 2.5, false, true], ['Curl con barra Z', 3, '8-12', 10, 75, 2.5],
    ['Press francés con barra Z', 3, '10-12', 12, 75, 2.5], ['Curl predicador máquina', 3, '10-12', 12, 75, 2.5, false, true],
    ['Tríceps polea sentado', 3, '12-15', 12, 75, 2.5, false, true]],
  'Legs': [
    ['Sentadilla con barra, rango tolerado', 3, '8-10', 10, 150, 2.5, true], ['Peso muerto rumano con mancuernas', 3, '8-10', 8, 150, 2, true],
    ['Prensa 45° con discos', 3, '10-12', 12, 120, 5, true], ['Curl femoral sentado', 3, '10-12', 10, 90, 2.5, true],
    ['Extensión de cuádriceps', 3, '12-15', 15, 90, 2.5, false, true], ['Gemelos sentado con discos', 4, '12-15', 15, 60, 2.5],
    ['Abductores máquina', 2, '15', 15, 60, 2.5], ['Aductores máquina', 2, '15', 15, 60, 2.5]],
  'Push B': [
    ['Press inclinado con barra', 4, '6-10', 8, 150, 2.5], ['Press banca con mancuernas', 3, '8-10', 10, 120, 2],
    ['Press militar sentado con barra', 3, '8-10', 10, 120, 2.5], ['Cruce poleas sentado', 3, '12-15', 12, 75, 2.5, false, true],
    ['Lateral en polea', 4, '12-20', 15, 60, 1.25, false, true], ['Tríceps sobre cabeza con mancuerna', 3, '10-15', 12, 75, 2],
    ['Tríceps polea sentado', 3, '10-12', 12, 75, 2.5, false, true]],
  'Pull B': [
    ['Remo a una mano con mancuerna', 4, '8-12', 10, 90, 2], ['Jalón agarre neutro', 4, '8-10', 10, 120, 2.5],
    ['Remo en máquina con discos', 3, '10-12', 12, 90, 2.5, false, true], ['Face pull sentado', 3, '15', 15, 60, 2.5],
    ['Curl inverso con barra Z', 3, '12-15', 12, 60, 2.5], ['Curl inclinado', 3, '10-12', 12, 75, 2], ['Curl en máquina', 3, '12-15', 12, 60, 2.5, false, true]],
};
// Volumen extra: solo en hipertrofia (S2-6).
const EXTRA = {
  'Push A': ['Fondos en máquina'], 'Pull A': ['Encogimientos con mancuernas'], 'Brazos': [],
  'Legs': ['Abductores máquina', 'Aductores máquina'], 'Push B': ['Tríceps polea sentado'], 'Pull B': ['Curl inverso con barra Z'],
};
// Superseries (S2-6 y S8-11): el segundo ejercicio va sin descanso tras el primero.
const SUPER = {
  'Push A': [['Pec deck', 'Elevaciones laterales con mancuernas'], ['Tríceps polea sentado', 'Fondos en máquina']],
  'Pull A': [['Pájaros pecho apoyado con mancuernas', 'Encogimientos con mancuernas'], ['Curl con barra Z', 'Curl martillo sentado']],
  'Brazos': [['Elevaciones laterales con mancuernas', 'Reverse pec deck'], ['Curl con barra Z', 'Press francés con barra Z'], ['Curl predicador máquina', 'Tríceps polea sentado']],
  'Legs': [['Abductores máquina', 'Aductores máquina']],
  'Push B': [['Cruce poleas sentado', 'Lateral en polea'], ['Tríceps sobre cabeza con mancuerna', 'Tríceps polea sentado']],
  'Pull B': [['Face pull sentado', 'Curl inverso con barra Z'], ['Curl inclinado', 'Curl en máquina']],
};
// Solo como alternativa (o de una versión anterior de la rutina).
const OTHER = [
  ['Aperturas con mancuernas', 3, '12-15', 12, 75, 1], ['Pullover con mancuerna', 3, '10-12', 12, 90, 2],
  ['Sentadilla búlgara con mancuernas', 3, '10-12', 10, 120, 2, true], ['Gemelos de pie con mancuernas', 4, '12-15', 15, 60, 2],
  ['Curl concentrado con mancuerna', 3, '12-15', 12, 60, 1], ['Hack squat con discos', 3, '10-12', 12, 120, 5, true],
  ['Press convergente con discos', 3, '8-10', 10, 120, 2.5], ['Press inclinado con discos', 3, '8-10', 10, 120, 2.5],
  ['Press hombro con discos', 3, '8-10', 10, 120, 2.5], ['Jalón convergente con discos', 4, '8-10', 10, 120, 2.5],
];
// Rutina anterior (máquinas). No borrar: sin estos nombres, clean() descartaría las series ya registradas.
const OLD_DAYS = {
  'Push A': [
    ['Press pecho máquina', 4, '6-8', 8, 150, 2.5], ['Press inclinado máquina', 3, '8-10', 10, 120, 2.5],
    ['Press hombro máquina', 3, '8-10', 10, 120, 2.5], ['Pec deck', 3, '12-15', 12, 75, 2.5],
    ['Lateral en máquina', 4, '12-15', 12, 60, 2.5], ['Tríceps polea sentado', 3, '10-12', 12, 75, 2.5]],
  'Pull A': [
    ['Jalón al pecho', 4, '8-10', 10, 120, 2.5], ['Remo pecho apoyado', 4, '8-10', 10, 120, 2.5],
    ['Pullover en máquina', 3, '10-12', 12, 90, 2.5], ['Reverse pec deck', 3, '12-15', 15, 60, 2.5],
    ['Curl predicador máquina', 3, '8-12', 10, 75, 2.5], ['Curl martillo sentado', 3, '10-12', 12, 75, 2]],
  'Brazos': [
    ['Press hombro máquina', 3, '8-10', 10, 120, 2.5], ['Lateral en máquina', 4, '12-20', 15, 60, 2.5],
    ['Reverse pec deck', 3, '15', 15, 60, 2.5], ['Curl predicador máquina', 3, '8-12', 10, 75, 2.5],
    ['Tríceps polea sentado', 3, '10-12', 12, 75, 2.5], ['Curl martillo sentado', 2, '10-12', 12, 75, 2],
    ['Tríceps sobre cabeza', 2, '12-15', 12, 75, 2.5]],
  'Legs': [
    ['Peso muerto rumano', 3, '8-10', 8, 150, 2.5, true], ['Extensión de cuádriceps', 4, '12-15', 15, 90, 2.5],
    ['Prensa rango tolerado', 3, '10-12', 12, 150, 5], ['Curl femoral sentado', 3, '10-12', 10, 90, 2.5, true],
    ['Abductores máquina', 3, '15', 15, 60, 2.5], ['Aductores máquina', 3, '15', 15, 60, 2.5],
    ['Gemelos sentado', 4, '12-15', 15, 60, 2.5]],
  'Push B': [
    ['Press inclinado Smith', 4, '6-10', 8, 150, 2.5], ['Fondos en máquina', 3, '8-10', 10, 120, 2.5],
    ['Press hombro Smith', 3, '8-10', 10, 120, 2.5], ['Cruce poleas sentado', 3, '12-15', 12, 75, 2.5],
    ['Lateral en polea', 4, '12-20', 15, 60, 1.25], ['Tríceps sobre cabeza', 3, '10-15', 12, 75, 2.5]],
  'Pull B': [
    ['Jalón agarre neutro', 4, '8-10', 10, 120, 2.5], ['Remo unilateral apoyado', 4, '8-12', 10, 90, 2.5],
    ['Pullover en polea', 3, '12', 12, 90, 2.5], ['Face pull sentado', 3, '15', 15, 60, 2.5],
    ['Curl inclinado', 3, '10-12', 12, 75, 2], ['Curl en máquina', 3, '12-15', 12, 60, 2.5]],
};
// Alternativas en máquina o polea que se pueden elegir en cada ejercicio.
const ALT = {
  'Press banca con barra': ['Press pecho máquina', 'Press convergente con discos'],
  'Press inclinado con mancuernas': ['Press inclinado máquina', 'Press inclinado con discos'],
  'Press hombro sentado con mancuernas': ['Press hombro máquina', 'Press hombro con discos'],
  'Pec deck': ['Cruce poleas sentado', 'Aperturas con mancuernas'],
  'Elevaciones laterales con mancuernas': ['Lateral en máquina', 'Lateral en polea'],
  'Remo pecho apoyado con mancuernas': ['Remo pecho apoyado', 'Remo en máquina con discos'],
  'Jalón al pecho': ['Jalón convergente con discos'],
  'Jalón agarre neutro': ['Jalón convergente con discos'],
  'Pullover en máquina': ['Pullover en polea', 'Pullover con mancuerna'],
  'Pájaros pecho apoyado con mancuernas': ['Reverse pec deck'],
  'Reverse pec deck': ['Pájaros pecho apoyado con mancuernas'],
  'Face pull sentado': ['Pájaros pecho apoyado con mancuernas'],
  'Curl con barra Z': ['Curl predicador máquina'],
  'Press francés con barra Z': ['Tríceps sobre cabeza con mancuerna'],
  'Tríceps sobre cabeza con mancuerna': ['Tríceps sobre cabeza'],
  'Peso muerto rumano con mancuernas': ['Peso muerto rumano'],
  'Sentadilla con barra, rango tolerado': ['Hack squat con discos'],
  'Prensa 45° con discos': ['Sentadilla búlgara con mancuernas', 'Prensa rango tolerado'],
  'Gemelos sentado con discos': ['Gemelos sentado', 'Gemelos de pie con mancuernas'],
  'Press inclinado con barra': ['Press inclinado Smith', 'Press inclinado con discos'],
  'Press banca con mancuernas': ['Fondos en máquina', 'Press convergente con discos'],
  'Press militar sentado con barra': ['Press hombro Smith', 'Press hombro con discos'],
  'Cruce poleas sentado': ['Pec deck', 'Aperturas con mancuernas'],
  'Lateral en polea': ['Elevaciones laterales con mancuernas', 'Lateral en máquina'],
  'Remo a una mano con mancuerna': ['Remo unilateral apoyado'],
  'Remo en máquina con discos': ['Remo pecho apoyado', 'Pullover en polea'],
  'Curl en máquina': ['Curl concentrado con mancuerna'],
};
const WARMUP = ['Movilidad de cadera y hombro', 'Activaciones', 'Abdominales (3 ejercicios)', 'Hiperextensiones'];
const START = '2026-12-28';
const PHASES = ['Adaptación', 'Hipertrofia', 'Descarga', 'Fuerza', 'Test'];
const MAIN = ['Press banca con barra', 'Jalón al pecho', 'Remo pecho apoyado con mancuernas', 'Press inclinado con barra', 'Press hombro sentado con mancuernas', 'Press militar sentado con barra'];
const OLD_MAIN = ['Press pecho máquina', 'Jalón al pecho', 'Remo pecho apoyado', 'Press inclinado Smith', 'Press hombro máquina', 'Press hombro Smith'];
const DEF = {};
for (const x of [...Object.values(DAYS), ...Object.values(OLD_DAYS), OTHER].flat()) DEF[x[0]] ??= x;
const loadNote = name => /discos/.test(name) ? 'Anota solo los kg de discos, sin contar la máquina.'
  : /barra/.test(name) ? 'Anota el total, barra incluida.'
  : /mancuernas|martillo|Curl inclinado/.test(name) ? 'Anota los kg de una sola mancuerna, no la suma.' : '';

const weekRaw = d => Math.floor((Date.parse(d) - Date.parse(START)) / 604800000) + 1;
const weekNo = d => Math.max(1, Math.min(12, weekRaw(d)));
const phaseOf = w => w <= 1 ? 0 : w <= 6 ? 1 : w === 7 ? 2 : w <= 11 ? 3 : 4;
const dayFor = d => {
  const wd = new Date(d + 'T12:00:00').getDay();
  return [null, 'Push A', 'Pull A', weekNo(d) <= 2 ? 'Brazos' : 'Legs', 'Push B', 'Pull B', null][wd];
};

function planFor(date, x) {
  const [name, baseSets, baseRange, baseReps, baseRest, step, ham, finisher] = x;
  const w = weekNo(date), f = phaseOf(w), main = MAIN.includes(name) || OLD_MAIN.includes(name);
  let sets = baseSets, range = baseRange, reps = baseReps, rest = baseRest;
  let rir = [2, w < 5 ? 2 : 1, 3, w < 10 ? 2 : 1, 1][f];
  if (main && f === 0) { range = '8-10'; reps = 10; }
  if (main && f === 1) { range = '8-10'; reps = 8; if (w >= 5) sets += 1; }
  if (main && f === 3) { range = '4-6'; reps = 5; sets = 5; rest = 180; }
  if (main && f === 4) { range = '3-5'; reps = 4; sets = 3; rest = 180; }
  if (f === 2 || (f === 4 && !main)) sets = Math.ceil(sets / 2);
  if (!main && !ham && (f === 1 || f === 3)) rir = 1;
  if (ham && w <= 4) rir = 3;
  const bounds = range.split('-').map(Number);
  return { name, w, f, sets, range, reps, rest, rir, step, main, ham, drop: !!finisher && (f === 1 || f === 3), low: bounds[0], top: bounds[bounds.length - 1] };
}

/* ───────── Datos (solo en este teléfono) ───────── */
const KEY = 'registro-gym:v1';
const empty = () => ({ version: 1, sessions: {}, body: {} });
let db = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return raw ? clean(raw) : empty();
  } catch { return empty(); }
}
function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch { toast('No se pudo guardar: revisa el espacio del teléfono'); }
}
// Acepta solo la forma esperada (datos guardados o copia importada).
function clean(raw) {
  if (!raw || raw.version !== 1 || typeof raw.sessions !== 'object') throw new Error('formato');
  const out = empty(), isDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d);
  const num = v => Number.isFinite(v) && v >= 0 && v < 2000;
  for (const [d, s] of Object.entries(raw.sessions || {})) {
    if (!isDate(d) || !s) continue;
    const ex = {};
    for (const x of Object.values(DEF)) {
      const sets = s.ex?.[x[0]];
      if (Array.isArray(sets)) ex[x[0]] = sets.filter(p => Array.isArray(p) && num(p[0]) && num(p[1])).map(p => [p[0], p[1]]);
    }
    out.sessions[d] = {
      day: DAYS[s.day] ? s.day : (dayFor(d) || 'Push A'), ex,
      warm: WARMUP.map((_, i) => !!s.warm?.[i]),
      spin: ['alta', 'suave'].includes(s.spin) ? s.spin : null,
    };
  }
  for (const [d, m] of Object.entries(raw.body || {})) {
    if (!isDate(d) || !m) continue;
    const row = {};
    for (const k of ['peso', 'brazo', 'pecho', 'muslo']) if (num(m[k]) && m[k] > 0) row[k] = m[k];
    if (Object.keys(row).length) out.body[d] = row;
  }
  const food = cleanFood(raw.food);
  if (food) out.food = food;
  return out;
}

const session = date => db.sessions[date];
const hasSets = s => !!s && Object.values(s.ex).some(a => a.length);
// Mirar otra rutina en una fecha que ya tiene series es solo vista previa: lo registrado pertenece a su sesión.
const isPreview = (date, day) => hasSets(session(date)) && session(date).day !== day;

// Ejercicios del día. En cada hueco va la variante elegida o, si no, la que ya tenga series.
// Lo registrado que no ocupa hueco se añade al final, para que nada quede oculto.
function exercisesFor(date, day) {
  const ex = isPreview(date, day) ? {} : session(date)?.ex ?? {};
  const logged = n => ex[n]?.length > 0;
  const hard = phaseOf(weekNo(date)) === 1;
  const list = DAYS[day].filter(x => hard || !EXTRA[day].includes(x[0])).map(x => {
    const options = [x[0], ...(ALT[x[0]] ?? []).filter(n => !DAYS[day].some(y => y[0] === n))];
    const name = ui.pick[`${date}|${x[0]}`] ?? options.find(logged) ?? x[0];
    return { slot: x[0], options, x: name === x[0] ? x : [name, x[1], x[2], x[3], x[4], DEF[name][5], x[6], x[7]] };
  });
  const names = new Set(list.map(e => e.x[0]));
  for (const n of Object.keys(ex)) if (logged(n) && !names.has(n)) list.push({ extra: true, options: [], x: DEF[n] });
  return list;
}
// Pareja de superserie de un ejercicio: { first, second } con los nombres que tocan hoy, o null.
function pairOf(date, day, name) {
  if (![1, 3].includes(phaseOf(weekNo(date)))) return null;
  const list = exercisesFor(date, day).filter(e => !e.extra), slot = list.find(e => e.x[0] === name)?.slot;
  const pair = SUPER[day].find(a => a.includes(slot))?.map(n => list.find(e => e.slot === n));
  return pair?.every(Boolean) ? { first: pair[0], second: pair[1] } : null;
}
function ensure(date, day) {
  return db.sessions[date] ??= { day, ex: {}, warm: WARMUP.map(() => false), spin: null };
}
const pastOf = (name, date) => Object.keys(db.sessions).filter(d => d < date && db.sessions[d].ex[name]?.length).sort().map(d => [d, db.sessions[d].ex[name]]);
// 1RM estimado (Epley) sumando las reps en reserva objetivo de ese día, para comparar bloques entre sí.
const e1rm = (date, name, sets) => {
  const { rir } = planFor(date, DEF[name]);
  return Math.max(0, ...sets.map(([kg, reps]) => kg > 0 ? kg * (1 + (reps + rir) / 30) : 0));
};

// Mismo bloque = doble progresión; bloque nuevo = desde el 1RM estimado; descarga = -10 %.
function suggest(date, p) {
  const past = pastOf(p.name, date);
  if (!past.length) return { kg: null, reps: p.reps };
  const [ld, sets] = past[past.length - 1];
  const round = kg => Math.round(kg / p.step) * p.step;
  const top = Math.max(...sets.map(s => s[0]));
  if (p.f === 2) return { kg: round(top * (phaseOf(weekNo(ld)) === 2 ? 1 : 0.9)), reps: p.reps };
  if (phaseOf(weekNo(ld)) !== p.f) {
    const best = Math.max(...past.map(e => e1rm(e[0], p.name, e[1])));
    return { kg: round(best / (1 + (p.reps + p.rir) / 30)), reps: p.reps };
  }
  const up = sets.length >= p.sets && sets.every(s => s[1] >= p.top);
  return up ? { kg: top + p.step, reps: p.low } : { kg: top, reps: Math.min(p.top, sets[0][1] + 1) };
}
// Línea base: semanas 1-2, o la primera sesión si el ejercicio empieza después.
function progress(name) {
  const all = pastOf(name, '9999-99-99').map(([d, s]) => ({ d, v: e1rm(d, name, s) })).filter(p => p.v > 0);
  if (!all.length) return null;
  const early = all.filter(p => weekNo(p.d) <= 2);
  const base = early.length ? Math.max(...early.map(p => p.v)) : all[0].v;
  const last = all[all.length - 1].v;
  return { all, base, last, pct: (last / base - 1) * 100 };
}

/* ───────── Utilidades de interfaz ───────── */
const $ = sel => document.querySelector(sel);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmt = v => String(Math.round(v * 100) / 100).replace('.', ',');
const niceDate = (d, opts = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(d + 'T12:00:00').toLocaleDateString('es-ES', opts);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const parse = v => { const n = Number(String(v).trim().replace(',', '.')); return String(v).trim() !== '' && Number.isFinite(n) ? n : null; };

let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

const ui = { tab: 'hoy', date: iso(new Date()), day: null, open: null, chart: MAIN[0], pick: {} };
const currentDay = () => ui.day ?? session(ui.date)?.day ?? dayFor(ui.date) ?? 'Push A';

/* ───────── Temporizador de descanso ───────── */
let restEnd = 0, restTick;
function startRest(sec) { restEnd = Date.now() + sec * 1000; clearInterval(restTick); restTick = setInterval(drawRest, 250); drawRest(); }
function stopRest() { restEnd = 0; clearInterval(restTick); $('#rest').hidden = true; }
function drawRest() {
  if (!restEnd) return;
  const left = Math.ceil((restEnd - Date.now()) / 1000);
  if (left <= 0) { stopRest(); navigator.vibrate?.([200, 100, 200]); toast('Descanso terminado'); return; }
  $('#rest').hidden = false;
  $('#restTime').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
}

/* ───────── Vistas ───────── */
function viewHoy() {
  const date = ui.date, day = currentDay(), preview = isPreview(date, day), saved = session(date), s = preview ? undefined : saved, today = iso(new Date());
  const w = weekRaw(date), f = phaseOf(weekNo(date));
  const list = exercisesFor(date, day).map(e => {
    const p = { ...planFor(date, e.x), slot: e.slot, options: e.options, pair: e.extra ? null : pairOf(date, day, e.x[0]) };
    return e.extra ? { ...p, sets: s.ex[p.name].length } : p;
  });
  const done = list.reduce((n, p) => n + Math.min(p.sets, s?.ex[p.name]?.length ?? 0), 0);
  const total = list.reduce((n, p) => n + p.sets, 0);
  if (ui.open === null) ui.open = list.find(p => (s?.ex[p.name]?.length ?? 0) < p.sets)?.name ?? '';

  const head = `
    <section class="hero">
      <div class="eyebrow">${w < 1 ? `Empieza el ${niceDate(START, { day: 'numeric', month: 'long' })}` : w > 12 ? 'Plan completado' : `Semana ${w} de 12 · ${PHASES[f]}`}</div>
      <h1>${esc(day)}</h1>
      <div class="row between">
        <label class="datebox">${date === today ? 'Hoy · ' : ''}${niceDate(date)}<input type="date" id="date" value="${date}" aria-label="Fecha de la sesión"></label>
        <span class="count">${preview ? 'Vista previa' : `${done}/${total} series`}</span>
      </div>
      <div class="bar"><i style="width:${total ? done / total * 100 : 0}%"></i></div>
      ${preview ? `<p class="hint">El ${niceDate(date)} ya tienes registrado ${esc(saved.day)}. Esto es solo una vista previa: para entrenar ${esc(day)}, elige su fecha arriba.</p>` : ''}
      ${!dayFor(date) && !saved ? '<p class="hint">Fin de semana: descanso o spinning. Puedes elegir una sesión si vas a entrenar.</p>' : ''}
    </section>
    <nav class="chips">${Object.keys(DAYS).map(d => `<button class="chip ${d === day ? 'on' : ''}" data-act="day" data-v="${d}">${d}</button>`).join('')}</nav>`;

  const warm = `
    <section class="card">
      <h2>Entrada en calor · 15 min</h2>
      ${WARMUP.map((t, i) => `<button class="check ${s?.warm[i] ? 'on' : ''}" data-act="warm" data-v="${i}" aria-pressed="${!!s?.warm[i]}"><span></span>${t}</button>`).join('')}
    </section>`;

  const cards = list.map((p, idx) => {
    const sets = s?.ex[p.name] ?? [], sug = suggest(date, p), prev = pastOf(p.name, date).pop();
    const open = ui.open === p.name, full = sets.length >= p.sets;
    const rows = Math.max(p.sets, sets.length);
    const prevKg = sets.length ? sets[sets.length - 1][0] : sug.kg;
    const setRows = Array.from({ length: rows }, (_, i) => {
      const v = sets[i], isNext = i === sets.length;
      return `<div class="set ${v ? 'done' : ''} ${isNext ? 'next' : ''}">
        <span class="n">${i + 1}</span>
        <input inputmode="decimal" autocomplete="off" aria-label="Kilos serie ${i + 1}" data-f="kg" data-ex="${esc(p.name)}" data-i="${i}" value="${v ? fmt(v[0]) : ''}" placeholder="${prevKg === null ? 'kg' : fmt(prevKg)}" ${i > sets.length ? 'disabled' : ''}>
        <input inputmode="numeric" autocomplete="off" aria-label="Repeticiones serie ${i + 1}" data-f="reps" data-ex="${esc(p.name)}" data-i="${i}" value="${v ? v[1] : ''}" placeholder="${sug.reps}" ${i > sets.length ? 'disabled' : ''}>
        <button class="ok" data-act="log" data-ex="${esc(p.name)}" data-i="${i}" aria-label="${v ? 'Borrar serie' : 'Serie hecha'} ${i + 1}" ${i > sets.length ? 'disabled' : ''}>${v ? '✕' : '✓'}</button>
      </div>`;
    }).join('');
    return `<article class="card ex ${full ? 'full' : ''}">
      <button class="exhead" data-act="open" data-v="${esc(p.name)}" aria-expanded="${open}">
        <span class="idx">${full ? '✓' : idx + 1}</span>
        <span class="t"><b>${esc(p.name)}</b><small>${p.sets}×${p.range} · RIR ${p.rir} · ${p.rest} s${p.main ? ' · básico' : ''}${p.pair ? ' · superserie' : ''}</small></span>
        <span class="count">${sets.length}/${p.sets}</span>
      </button>
      ${open ? `<div class="body">
        <p class="hint">${prev ? `Anterior (${niceDate(prev[0], { day: 'numeric', month: 'short' })}): ${prev[1].map(a => fmt(a[0]) + '×' + a[1]).join(' · ')}` : 'Primera sesión: elige un peso que te deje ' + p.rir + ' reps en reserva.'}</p>
        ${loadNote(p.name) ? `<p class="hint">${loadNote(p.name)}</p>` : ''}
        ${p.pair ? `<p class="hint"><b>Superserie</b> con ${esc((p.pair.first.x[0] === p.name ? p.pair.second : p.pair.first).x[0])}: ${p.pair.first.x[0] === p.name ? 'pasa a él sin descansar' : 'descansa al terminar esta serie'}.</p>` : ''}
        ${p.drop ? '<p class="hint"><b>Remate:</b> última serie al fallo, baja un 25 % y sigue hasta el fallo sin descansar. Registra solo las reps antes de bajar.</p>' : ''}
        ${p.ham ? '<p class="hint warn">Progresa de forma gradual en este ejercicio.</p>' : ''}
        ${preview ? '' : `<div class="set labels"><span></span><span>kg</span><span>reps</span><span></span></div>
        ${setRows}
        <button class="link" data-act="extra" data-ex="${esc(p.name)}">Añadir serie con los mismos datos</button>
        ${p.options.filter(n => !list.some(q => q.name === n)).map(n => `<button class="link" data-act="swap" data-slot="${esc(p.slot)}" data-v="${esc(n)}">Cambiar a ${esc(n)}</button>`).join('')}`}
      </div>` : ''}
    </article>`;
  }).join('');

  const spin = `
    <section class="card">
      <h2>Spinning</h2>
      <div class="chips flat">${[['alta', 'Intensa'], ['suave', 'Suave (Z2)']].map(([v, t]) => `<button class="chip ${s?.spin === v ? 'on' : ''}" data-act="spin" data-v="${v}">${t}</button>`).join('')}</div>
    </section>`;
  return preview ? head + cards : head + warm + cards + spin;
}

function viewHistorial() {
  const dates = Object.keys(db.sessions).filter(d => {
    const s = db.sessions[d];
    return s.spin || hasSets(s);
  }).sort().reverse();
  if (!dates.length) return '<h1>Historial</h1><p class="empty">Todavía no hay sesiones. Registra tu primera serie en "Entrenar".</p>';
  return '<h1>Historial</h1>' + dates.map(d => {
    const s = db.sessions[d], ex = Object.entries(s.ex).filter(([, a]) => a.length);
    const vol = ex.reduce((n, [, a]) => n + a.reduce((m, [kg, r]) => m + kg * r, 0), 0);
    return `<article class="card">
      <div class="row between"><h2>${niceDate(d)} · ${ex.length ? esc(s.day) : 'Spinning'}</h2><button class="link" data-act="edit" data-v="${d}">Abrir</button></div>
      <p class="hint">Semana ${weekNo(d)}${ex.length ? ` · ${plural(ex.reduce((n, [, a]) => n + a.length, 0), 'serie', 'series')} · ${Math.round(vol).toLocaleString('es-ES')} kg movidos` : ''}${s.spin ? ` · spinning ${s.spin === 'alta' ? 'intenso' : 'suave'}` : ''}</p>
      ${ex.map(([n, a]) => `<p class="line"><b>${esc(n)}</b><span>${a.map(p => fmt(p[0]) + '×' + p[1]).join(' · ')}</span></p>`).join('')}
      ${ex.length ? `<label class="hint">Cambiar tipo de sesión<select data-retag="${d}">${Object.keys(DAYS).map(n => `<option ${n === s.day ? 'selected' : ''}>${n}</option>`).join('')}</select></label>` : ''}
      <button class="link" data-act="remove" data-v="${d}">Borrar este día</button>
    </article>`;
  }).join('');
}

function chartSvg(points, label) {
  if (!points.length) return '<p class="empty">Sin datos todavía.</p>';
  const W = 340, H = 170, L = 36, R = 12, T = 14, B = 24;
  const vals = points.map(p => p.v);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const pad = (hi - lo) * 0.15 || 1; lo -= pad; hi += pad;
  const t = points.map(p => Date.parse(p.d)), t0 = t[0], span = t[t.length - 1] - t0;
  const x = i => span ? L + (t[i] - t0) / span * (W - L - R) : (L + W - R) / 2;
  const y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  const grid = [lo, (lo + hi) / 2, hi].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${Math.round(v)}</text>`).join('');
  const dates = [0, points.length - 1].filter((v, i, a) => a.indexOf(v) === i)
    .map((i, k) => `<text x="${x(i)}" y="${H - 6}" text-anchor="${points.length === 1 ? 'middle' : k ? 'end' : 'start'}">${niceDate(points[i].d, { day: 'numeric', month: 'short' })}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${grid}${dates}
    <polyline points="${points.map((p, i) => x(i) + ',' + y(p.v)).join(' ')}"/>
    ${points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="3.5"><title>${niceDate(p.d)}: ${fmt(p.v)}</title></circle>`).join('')}</svg>`;
}

function viewProgreso() {
  const current = new Set(Object.values(DAYS).flat().map(x => x[0]));
  const names = Object.keys(DEF).filter(n => current.has(n) || progress(n));
  const pr = progress(ui.chart);
  const summary = MAIN.map(n => {
    const p = progress(n);
    return `<p class="line"><b>${esc(n)}</b><span>${p ? `${fmt(Math.round(p.last))} kg <em class="${p.pct >= 0 ? 'up' : 'down'}">${p.pct >= 0 ? '+' : ''}${fmt(Math.round(p.pct * 10) / 10)} %</em>` : '—'}</span></p>`;
  }).join('');
  const bodyDates = Object.keys(db.body).sort();
  const last = db.body[ui.date] ?? {};
  const weights = bodyDates.filter(d => db.body[d].peso).map(d => ({ d, v: db.body[d].peso }));
  return `<h1>Progreso</h1>
    <section class="card"><h2>1RM estimado · básicos</h2><p class="hint">Último valor y cambio frente a tu línea base (semanas 1-2).</p>${summary}</section>
    <section class="card"><h2>Evolución</h2>
      <select id="chart" aria-label="Ejercicio">${names.map(n => `<option ${n === ui.chart ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
      ${chartSvg(pr?.all ?? [], '1RM estimado de ' + ui.chart)}
      <p class="hint">1RM estimado (kg): Epley sobre reps + reserva objetivo. Supone que cumples el RIR; orientativo por encima de 10-12 reps.</p>
    </section>
    <section class="card"><h2>Medidas corporales</h2>
      <p class="hint">Se guardan con fecha de ${niceDate(iso(new Date()))}.</p>
      <form id="bodyForm" class="grid2">
        ${[['peso', 'Peso (kg)'], ['brazo', 'Brazo (cm)'], ['pecho', 'Pecho (cm)'], ['muslo', 'Muslo (cm)']].map(([k, t]) => `<label>${t}<input name="${k}" inputmode="decimal" autocomplete="off" value="${db.body[iso(new Date())]?.[k] ? fmt(db.body[iso(new Date())][k]) : ''}"></label>`).join('')}
        <button class="primary">Guardar medidas</button>
      </form>
      ${weights.length ? '<h3>Peso corporal</h3>' + chartSvg(weights, 'Peso corporal') : ''}
      ${bodyDates.slice().reverse().map(d => `<p class="line"><b>${niceDate(d)}</b><span>${Object.entries(db.body[d]).map(([k, v]) => `${k} ${fmt(v)}`).join(' · ')}</span></p>`).join('')}
    </section>`;
}

function viewPlan() {
  const now = weekRaw(iso(new Date()));
  const blocks = [[1, 1, 'Adaptación', '8-10 reps · RIR 2'], [2, 6, 'Hipertrofia', '8-10 reps · RIR 2→1 · +1 serie en S5-6'], [7, 7, 'Descarga', 'Mitad de series · −10 % de carga'], [8, 11, 'Fuerza', '5×4-6 · RIR 2→1'], [12, 12, 'Test', '3×3-5 · compara tu 1RM']];
  const day = d => { const x = new Date(START + 'T12:00:00'); x.setDate(x.getDate() + d); return niceDate(iso(x), { day: 'numeric', month: 'short' }); };
  return `<h1>Plan de 12 semanas</h1>
    <section class="card">${blocks.map(([a, b, n, t]) => `<div class="block ${now >= a && now <= b ? 'on' : ''}"><b>${a === b ? 'S' + a : `S${a}-${b}`} · ${n}</b><small>${day((a - 1) * 7)} – ${day(b * 7 - 1)}</small><span>${t}</span></div>`).join('')}
    <p class="hint">Las pautas de reps y series por bloque se aplican a los básicos. El resto mantiene su rango, con mitad de series en S7 y S12. Los marcados como remate llevan una bajada de peso en la última serie en S2-6 y S8-11, igual que las superseries. Los marcados como S2-6 son volumen extra de hipertrofia.</p></section>
    <section class="card"><h2>Semana tipo</h2>${[['Lunes', 'Push A'], ['Martes', 'Pull A'], ['Miércoles', 'Brazos (S1-2) · Legs (desde S3)'], ['Jueves', 'Push B'], ['Viernes', 'Pull B']].map(([d, t]) => `<p class="line"><b>${d}</b><span>${t}</span></p>`).join('')}
    <p class="hint">Spinning: lunes (intenso), viernes (suave), sábado (intenso). Domingo libre.</p></section>
    ${Object.entries(DAYS).map(([d, ex]) => `<section class="card"><h2>${d}</h2>${ex.map(x => `<p class="line"><b>${esc(x[0])}${MAIN.includes(x[0]) ? ' ★' : ''}${x[7] ? ' · remate' : ''}${EXTRA[d].includes(x[0]) ? ' · S2-6' : ''}</b><span>${x[1]}×${x[2]}</span></p>`).join('')}${SUPER[d].map(a => `<p class="hint">Superserie: ${a.map(esc).join(' + ')}</p>`).join('')}</section>`).join('')}
    <section class="card"><h2>Copia de seguridad</h2>
      <p class="hint">Tus datos viven solo en este teléfono. Exporta una copia cada semana.</p>
      <button class="primary" data-act="backup">Guardar copia (.json)</button>
      <button class="ghost" data-act="csv">Exportar a Excel (.csv)</button>
      <label class="ghost file">Restaurar copia<input type="file" id="import" accept=".json,application/json"></label>
    </section>`;
}

const VIEWS = { comida: viewComida, hoy: viewHoy, historial: viewHistorial, progreso: viewProgreso, plan: viewPlan };
function render() {
  $('#view').innerHTML = VIEWS[ui.tab]();
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-current', b.dataset.v === ui.tab ? 'page' : 'false'));
}

/* ───────── Acciones ───────── */
const field = (f, ex, i) => [...document.querySelectorAll(`input[data-f="${f}"]`)].find(e => e.dataset.ex === ex && e.dataset.i === String(i));
function readSet(ex, i) {
  const k = field('kg', ex, i), r = field('reps', ex, i);
  const kg = parse(k.value || k.placeholder), reps = parse(r.value || r.placeholder);
  if (kg === null || kg < 0 || kg > 999 || reps === null || reps < 1 || reps > 99 || !Number.isInteger(reps)) return null;
  return [kg, reps];
}
function addSet(name, pair) {
  const day = currentDay(), s = ensure(ui.date, day);
  s.day = day;
  (s.ex[name] ??= []).push(pair);
  persist();
  const p = planFor(ui.date, exercisesFor(ui.date, day).find(e => e.x[0] === name).x);
  const n = s.ex[name].length, duo = pairOf(ui.date, day, name), count = e => s.ex[e.x[0]]?.length ?? 0;
  const goSecond = duo?.first.x[0] === name && count(duo.second) < Math.min(n, planFor(ui.date, duo.second.x).sets);
  if (goSecond) { stopRest(); ui.open = duo.second.x[0]; toast(`Sin descanso: ${ui.open}`); }
  else {
    if (ui.date === iso(new Date())) startRest(p.rest);
    if (duo?.second.x[0] === name && count(duo.first) < planFor(ui.date, duo.first.x).sets) ui.open = duo.first.x[0];
    else if (n === p.sets) ui.open = null;
  }
  render();
}
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const ACTIONS = {
  tab: v => { ui.tab = v; if (v === 'hoy') ui.open = null; window.scrollTo(0, 0); render(); },
  day: v => { ui.day = v; ui.open = null; render(); },
  open: v => { ui.open = ui.open === v ? '' : v; render(); },
  swap: (v, el) => { ui.pick[`${ui.date}|${el.dataset.slot}`] = v; ui.open = v; render(); },
  warm: v => { const s = ensure(ui.date, currentDay()); s.warm[+v] = !s.warm[+v]; persist(); render(); },
  spin: v => { const s = ensure(ui.date, currentDay()); s.spin = s.spin === v ? null : v; persist(); render(); },
  log: (_, el) => {
    const ex = el.dataset.ex, i = +el.dataset.i, sets = session(ui.date)?.ex[ex] ?? [];
    if (i < sets.length) { sets.splice(i, 1); persist(); stopRest(); render(); return; }
    const pair = readSet(ex, i);
    if (!pair) return toast('Escribe kilos y repeticiones válidos');
    addSet(ex, pair);
  },
  extra: (_, el) => {
    const sets = session(ui.date)?.ex[el.dataset.ex];
    if (!sets?.length) return toast('Registra primero una serie');
    if (sets.length >= 10) return toast('Máximo 10 series');
    addSet(el.dataset.ex, [...sets[sets.length - 1]]);
    ui.open = el.dataset.ex; render();
  },
  edit: d => { ui.date = d; ui.day = db.sessions[d].day; ui.tab = 'hoy'; ui.open = null; window.scrollTo(0, 0); render(); },
  remove: d => {
    if (!confirm(`¿Borrar todo lo registrado el ${niceDate(d)}? No se puede deshacer.`)) return;
    delete db.sessions[d]; persist(); render(); toast('Día borrado');
  },
  food: v => { ui.food = v; render(); },
  skip: () => stopRest(),
  more: () => { restEnd += 30000; drawRest(); },
  backup: () => download(`registro-gym-${iso(new Date())}.json`, JSON.stringify(db), 'application/json'),
  csv: () => {
    const rows = ['fecha;semana;sesion;ejercicio;serie;kg;reps;1rm_estimado'];
    for (const d of Object.keys(db.sessions).sort()) {
      const s = db.sessions[d];
      for (const [n, sets] of Object.entries(s.ex)) sets.forEach(([kg, reps], i) =>
        rows.push([d, weekNo(d), s.day, n, i + 1, fmt(kg), reps, fmt(e1rm(d, n, [[kg, reps]]))].join(';')));
    }
    if (rows.length === 1) return toast('Todavía no hay series para exportar');
    download(`registro-gym-${iso(new Date())}.csv`, '\ufeff' + rows.join('\r\n'), 'text/csv;charset=utf-8');
  },
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && !el.disabled) ACTIONS[el.dataset.act]?.(el.dataset.v, el);
});
// Corregir una serie ya registrada se guarda al salir del campo.
document.addEventListener('change', async e => {
  const el = e.target;
  if (el.id === 'date') { if (el.value) { ui.date = el.value; ui.day = null; ui.open = null; render(); } }
  else if (el.id === 'chart') { ui.chart = el.value; render(); }
  else if (el.dataset.retag) {
    const s = db.sessions[el.dataset.retag];
    if (confirm(`¿Guardar el entrenamiento del ${niceDate(el.dataset.retag)} como ${el.value} en vez de ${s.day}? Tus series no cambian.`)) {
      s.day = el.value; ui.day = null; ui.open = null; persist(); toast('Tipo de sesión cambiado');
    }
    render();
  }
  else if (el.dataset.meal) { (db.food.picks ??= {})[el.dataset.meal] = +el.value; persist(); render(); }
  else if (el.id === 'import') {
    try {
      const data = clean(JSON.parse(await el.files[0].text()));
      if (!confirm('Se reemplazarán los datos de este teléfono por los de la copia. ¿Continuar?')) return;
      db = data; persist(); render(); toast('Copia restaurada');
    } catch { toast('El archivo no es una copia válida'); }
  } else if (el.dataset.f) {
    const ex = el.dataset.ex, i = +el.dataset.i, sets = session(ui.date)?.ex[ex];
    if (!sets || i >= sets.length) return;
    const pair = readSet(ex, i);
    if (!pair) { toast('Valor no válido'); el.value = el.dataset.f === 'kg' ? fmt(sets[i][0]) : sets[i][1]; return; }
    sets[i] = pair; persist(); toast('Serie actualizada');
  }
});
document.addEventListener('submit', e => {
  if (e.target.id === 'foodForm') {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    const food = cleanFood({ peso: parse(v.peso), altura: parse(v.altura), edad: parse(v.edad), meta: v.meta, picks: db.food?.picks });
    if (!food) return toast('Revisa peso, altura y edad');
    db.food = food; persist(); window.scrollTo(0, 0); render(); toast('Plan calculado');
    return;
  }
  if (e.target.id !== 'bodyForm') return;
  e.preventDefault();
  const row = {};
  for (const [k, v] of new FormData(e.target)) { const n = parse(v); if (n !== null && n > 0 && n < 500) row[k] = n; }
  if (!Object.keys(row).length) return toast('Escribe al menos una medida');
  db.body[iso(new Date())] = row; persist(); render(); toast('Medidas guardadas');
});
// Si la app quedó abierta de un día para otro, vuelve a la fecha de hoy.
let lastDay = iso(new Date());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  const now = iso(new Date());
  if (now !== lastDay) { lastDay = now; ui.date = now; ui.day = null; ui.open = null; render(); }
  drawRest();
});

render();
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
