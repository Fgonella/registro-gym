'use strict';

/* ───────── Plan de alimentación ───────── */
// Por 100 g: [nombre, proteína, hidratos, grasa]. Arroz, patata, pasta y carnes: peso ya cocinado.
const FOOD = {
  pollo: ['Pollo a la plancha', 31, 0, 3.6], atun: ['Atún al natural (escurrido)', 25, 0, 1],
  claras: ['Claras de huevo', 11, 0.7, 0.2], huevo: ['Huevo entero', 12.5, 0.7, 9.5],
  skyr: ['Skyr o yogur griego 0 %', 10, 4, 0.2], whey: ['Proteína whey', 78, 8, 6], pavo: ['Pavo en lonchas', 18, 2, 3],
  merluza: ['Merluza o pescado blanco', 23, 0, 2], salmon: ['Salmón', 22, 0, 13], ternera: ['Ternera magra', 28, 0, 6],
  arroz: ['Arroz cocido', 2.7, 28, 0.3], patata: ['Patata hervida', 2, 18, 0.1], pasta: ['Pasta cocida', 5.5, 31, 1],
  pan: ['Pan integral', 9, 45, 3], avena: ['Avena', 13, 60, 7], platano: ['Plátano', 1.1, 23, 0.3],
  fruta: ['Fruta', 0.6, 13, 0.2], miel: ['Miel', 0.3, 82, 0], aceite: ['Aceite de oliva', 0, 0, 100],
  galleta: ['Galletas de arroz (≈8 g cada una)', 8, 81, 3], nueces: ['Frutos secos', 18, 12, 55], verdura: ['Ensalada o verdura', 1.5, 4, 0.2],
};
// Cada opción: p/c/f = alimento que se ajusta a tu objetivo; fixed = cantidad fija en gramos.
const MEALS = {
  pre: { name: 'Pre-gym', options: [
    { label: 'Skyr y plátano', p: 'skyr', c: 'platano', fixed: {} },
    { label: 'Tostada con miel y pavo', p: 'pavo', c: 'pan', fixed: { miel: 15 } }] },
  desayuno: { name: 'Desayuno (post-gym)', options: [
    { label: 'Huevos, claras y galletas de arroz + café o té', p: 'claras', c: 'galleta', fixed: { huevo: 110, fruta: 150, miel: 20 } },
    { label: 'Avena con whey y fruta', p: 'whey', c: 'avena', f: 'nueces', fixed: { fruta: 150 } },
    { label: 'Tostadas con huevos y claras', p: 'claras', c: 'pan', f: 'aceite', fixed: { huevo: 110, fruta: 150 } }] },
  almuerzo: { name: 'Almuerzo (trabajo)', options: [
    { label: 'Pollo, ensalada y arroz', p: 'pollo', c: 'arroz', f: 'aceite', fixed: { verdura: 200, fruta: 150 } },
    { label: 'Pollo, ensalada y patata', p: 'pollo', c: 'patata', f: 'aceite', fixed: { verdura: 200, pan: 60, fruta: 150 } },
    { label: 'Ensalada de atún + pollo con arroz', p: 'pollo', c: 'arroz', f: 'aceite', fixed: { atun: 60, verdura: 200, fruta: 150 } },
    { label: 'Ensalada de atún + pollo con patata', p: 'pollo', c: 'patata', f: 'aceite', fixed: { atun: 60, verdura: 200, pan: 60, fruta: 150 } }] },
  merienda: { name: 'Merienda', options: [
    { label: 'Skyr, avena, fruta y frutos secos', p: 'skyr', c: 'avena', f: 'nueces', fixed: { fruta: 150 } },
    { label: 'Sándwich de pavo', p: 'pavo', c: 'pan', f: 'aceite', fixed: {} }] },
  cena: { name: 'Cena', options: [
    { label: 'Pescado blanco con patata', p: 'merluza', c: 'patata', f: 'aceite', fixed: { verdura: 250 } },
    { label: 'Salmón con arroz', p: 'salmon', c: 'arroz', f: 'aceite', fixed: { verdura: 250 } },
    { label: 'Ternera con pasta', p: 'ternera', c: 'pasta', f: 'aceite', fixed: { verdura: 250 } },
    { label: 'Tortilla y claras con pan', p: 'claras', c: 'pan', f: 'aceite', fixed: { huevo: 110, verdura: 250 } }] },
};
// factor = gasto sobre el metabolismo basal; reparto por comida: [proteína, hidratos, grasa].
const DAYTYPES = {
  pesas: { name: 'Pesas por la mañana', factor: 1.6, split: { pre: [.08, .15, .04], desayuno: [.23, .25, .21], almuerzo: [.31, .30, .30], merienda: [.15, .12, .17], cena: [.23, .18, .28] } },
  doble: { name: 'Pesas + spinning tarde', factor: 1.8, split: { pre: [.08, .13, .04], desayuno: [.22, .22, .21], almuerzo: [.30, .28, .28], merienda: [.17, .20, .15], cena: [.23, .17, .32] } },
  spin: { name: 'Spinning por la mañana', factor: 1.55, split: { pre: [.08, .15, .04], desayuno: [.23, .25, .21], almuerzo: [.31, .28, .30], merienda: [.15, .12, .17], cena: [.23, .20, .28] } },
  descanso: { name: 'Descanso', factor: 1.4, split: { desayuno: [.25, .24, .24], almuerzo: [.33, .36, .30], merienda: [.17, .15, .18], cena: [.25, .25, .28] } },
};
const GOALS = { musculo: ['Ganar músculo', 250, 2], recomp: ['Recomposición', 0, 2.1], definir: ['Definir', -400, 2.2] };

function targets(f, type) {
  const bmr = 10 * f.peso + 6.25 * f.altura - 5 * f.edad + 5; // Mifflin-St Jeor, hombre
  const [, delta, gkg] = GOALS[f.meta];
  const kcal = Math.round(Math.max(bmr * 1.2, bmr * DAYTYPES[type].factor + delta) / 10) * 10;
  const p = Math.round(f.peso * gkg), g = Math.round(f.peso * 0.9);
  return { kcal, p, f: g, c: Math.max(0, Math.round((kcal - p * 4 - g * 9) / 4)) };
}

// Ajusta los gramos de las fuentes de hidratos, proteína y grasa, en ese orden.
function portion(option, goal) {
  const grams = { ...option.fixed };
  const have = i => Object.entries(grams).reduce((n, [k, v]) => n + FOOD[k][i] * v / 100, 0);
  const add = (key, i, want) => {
    if (!key) return;
    const g = Math.max(0, Math.round((want - have(i)) / (FOOD[key][i] / 100) / 5) * 5);
    if (g) grams[key] = (grams[key] || 0) + g;
  };
  add(option.c, 2, goal.c);
  add(option.p, 1, goal.p);
  add(option.f, 3, goal.f);
  const p = have(1), c = have(2), f = have(3);
  return { grams, p, c, f, kcal: p * 4 + c * 4 + f * 9 };
}

const dayTypeFor = date => {
  const s = session(date), wd = new Date(date + 'T12:00:00').getDay();
  if (wd === 0) return s?.spin ? 'spin' : 'descanso';
  if (wd === 6) return 'spin';
  return s?.spin || wd === 1 || wd === 5 ? 'doble' : 'pesas';
};

const SUPPLEMENTS = [
  ['Creatina monohidrato', '3-5 g cada día, también en descanso. La hora da igual.', 'Ya la tomas'],
  ['Proteína whey', 'Solo para llegar a la proteína del día.', 'Útil'],
  ['Cafeína', '1-3 mg/kg, 30-60 min antes de la sesión de la mañana. Evítala por la tarde.', 'Opcional'],
  ['Vitamina D', 'Solo si una analítica muestra déficit.', 'Según analítica'],
  ['Omega-3', 'Si comes pescado azul menos de 2 veces por semana.', 'Opcional'],
  ['Sales / electrolitos', 'En spinning de más de 1 h o con mucho sudor.', 'Opcional'],
];

function viewComida() {
  const f = db.food ?? {};
  const lastWeight = Object.keys(db.body).sort().reverse().map(d => db.body[d].peso).find(Boolean);
  const ready = f.peso && f.altura && f.edad;
  const form = `<form id="foodForm" class="grid2">
      <label>Peso (kg)<input name="peso" inputmode="decimal" required value="${f.peso ? fmt(f.peso) : lastWeight ? fmt(lastWeight) : ''}"></label>
      <label>Altura (cm)<input name="altura" inputmode="numeric" required value="${f.altura ?? ''}"></label>
      <label>Edad<input name="edad" inputmode="numeric" required value="${f.edad ?? ''}"></label>
      <label>Objetivo<select name="meta">${Object.entries(GOALS).map(([k, g]) => `<option value="${k}" ${f.meta === k ? 'selected' : ''}>${g[0]}</option>`).join('')}</select></label>
      <button class="primary">Calcular mi plan</button>
    </form>`;
  const supplements = `<section class="card"><h2>Suplementos</h2>
      ${SUPPLEMENTS.map(([n, t, tag]) => `<div class="supp"><div class="row between"><b>${n}</b><small>${tag}</small></div><p class="hint">${t}</p></div>`).join('')}
      <p class="hint">No hacen falta BCAA, quemagrasas ni "potenciadores de testosterona". Si tomas medicación, consulta antes con tu médico.</p></section>`;
  if (!ready) return `<h1>Comida</h1><section class="card"><h2>Tus datos</h2><p class="hint">Se guardan solo en este teléfono.</p>${form}</section>${supplements}`;

  const date = iso(new Date()), type = ui.food ?? dayTypeFor(date), t = targets(f, type), split = DAYTYPES[type].split;
  let total = 0, totalP = 0;
  const meals = Object.entries(split).map(([id, [sp, sc, sf]]) => {
    const meal = MEALS[id], i = Math.min(f.picks?.[id] ?? 0, meal.options.length - 1);
    const r = portion(meal.options[i], { p: t.p * sp, c: t.c * sc, f: t.f * sf });
    total += r.kcal; totalP += r.p;
    return `<section class="card"><div class="row between"><h2>${meal.name}</h2><span class="count">${Math.round(r.kcal / 10) * 10} kcal · ${Math.round(r.p)} g prot.</span></div>
      <select class="pick" data-meal="${id}" aria-label="Opción de ${meal.name}">${meal.options.map((o, n) => `<option value="${n}" ${n === i ? 'selected' : ''}>${o.label}</option>`).join('')}</select>
      ${Object.entries(r.grams).map(([k, g]) => `<p class="line"><b>${FOOD[k][0]}</b><span>${g} g</span></p>`).join('')}</section>`;
  }).join('');

  return `<h1>Comida</h1>
    <nav class="chips wrap">${Object.entries(DAYTYPES).map(([k, d]) => `<button class="chip ${k === type ? 'on' : ''}" data-act="food" data-v="${k}">${d.name}</button>`).join('')}</nav>
    <section class="card"><h2>Objetivo del día</h2>
      <div class="macros"><div><b>${t.kcal}</b><small>kcal</small></div><div><b>${t.p}</b><small>g proteína</small></div><div><b>${t.c}</b><small>g hidratos</small></div><div><b>${t.f}</b><small>g grasa</small></div></div>
      <p class="hint">El menú de abajo suma ${Math.round(total / 10) * 10} kcal y ${Math.round(totalP)} g de proteína. Arroz, patata, pasta y carne se pesan ya cocinados.</p>
    </section>
    ${meals}
    <section class="card"><h2>En el comedor</h2>
      <p class="hint">Pide el aceite aparte y dosifícalo (10 g = 1 cucharada). Sin báscula: 150 g de pollo ≈ una palma y media; 200 g de arroz ≈ un plato pequeño lleno.</p>
      <p class="hint">Agua: unos 35 ml por kg al día (${fmt(Math.round(f.peso * 35 / 100) / 10)} l), más 0,5 l por hora de spinning.</p>
    </section>
    <section class="card"><h2>Cómo ajustar</h2>
      <p class="hint">Son estimaciones. Pésate 3-4 mañanas por semana y mira la media de 2 semanas. Ganando músculo, busca +0,25-0,5 % del peso por semana; si no sube, añade 150-200 kcal en hidratos; si sube más rápido, quítalas.</p>
    </section>
    ${supplements}
    <section class="card"><h2>Tus datos</h2>${form}</section>`;
}

function cleanFood(raw) {
  const inRange = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
  if (!raw || !inRange(raw.peso, 40, 200) || !inRange(raw.altura, 140, 220) || !inRange(raw.edad, 18, 90)) return null;
  const picks = {};
  for (const id of Object.keys(MEALS)) if (Number.isInteger(raw.picks?.[id]) && MEALS[id].options[raw.picks[id]]) picks[id] = raw.picks[id];
  return { peso: raw.peso, altura: raw.altura, edad: raw.edad, meta: GOALS[raw.meta] ? raw.meta : 'musculo', picks };
}
