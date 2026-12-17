const ITEMS = [
  { id: 1, cat: "vocab", term: "Abate", def: "to lessen or reduce in strength", note: "e.g., The storm began to abate after midnight." },
  { id: 2, cat: "vocab", term: "Abysmal", def: "extremely bad; terrible", note: "e.g., Visibility on the highway was abysmal in the fog." },
  { id: 3, cat: "vocab", term: "Allude", def: "to refer to something indirectly", note: "e.g., She alluded to the novel's ending without spoiling it." },
  { id: 4, cat: "vocab", term: "Ambivalence", def: "mixed or conflicting feelings", note: "e.g., He felt ambivalence about moving to a new city." },
  { id: 5, cat: "vocab", term: "Anomaly", def: "something unusual that does not fit the pattern", note: "e.g., A sudden freeze in May was a weather anomaly." },
  { id: 6, cat: "vocab", term: "Brevity", def: "shortness, especially in speech or writing", note: "e.g., Strong speeches value clarity and brevity." },
  { id: 7, cat: "vocab", term: "Concede", def: "to admit that something is true, often unwillingly", note: "e.g., He conceded that her argument was stronger." },
  { id: 8, cat: "vocab", term: "Conceive", def: "to form an idea in the mind; to imagine", note: "e.g., Architects conceive a design before building." },
  { id: 9, cat: "vocab", term: "Condone", def: "to accept or allow behavior that is wrong", note: "e.g., The school does not condone cheating." },
  { id: 10, cat: "vocab", term: "Corroborate", def: "to confirm with more evidence", note: "e.g., Witness accounts corroborated the timeline." },
  { id: 11, cat: "vocab", term: "Devise", def: "to invent a plan or tool to solve a problem", note: "e.g., They devised a faster way to organize files." },
  { id: 12, cat: "vocab", term: "Discernment", def: "the ability to judge well", note: "e.g., Good editors show discernment when cutting scenes." },
  { id: 13, cat: "vocab", term: "Disparage", def: "to speak about someone as unimportant; to belittle", note: "e.g., Avoid disparaging teammates' efforts." },
  { id: 14, cat: "vocab", term: "Emphatic", def: "spoken or done with force and certainty", note: "e.g., She gave an emphatic 'no' to the offer." },
  { id: 15, cat: "vocab", term: "Exacerbate", def: "to make a problem worse", note: "e.g., Ignoring a small leak can exacerbate damage." },
  { id: 16, cat: "vocab", term: "Exploit", def: "to take unfair advantage of", note: "e.g., Laws protect workers from being exploited." },
  { id: 17, cat: "vocab", term: "Incisive", def: "sharp, clear, and direct", note: "e.g., Her incisive question cut straight to the issue." },
  { id: 18, cat: "vocab", term: "Incite", def: "to stir up or provoke", note: "e.g., Rumors can incite unnecessary panic." },
  { id: 19, cat: "vocab", term: "Lament", def: "to express grief or sorrow", note: "e.g., Characters in elegies lament a loss." },
  { id: 20, cat: "vocab", term: "Pensive", def: "deeply or sadly thoughtful", note: "e.g., He sat in a pensive silence by the window." },
  { id: 21, cat: "vocab", term: "Petulant", def: "childishly sulky or bad-tempered", note: "e.g., A petulant tone weakens a fair complaint." },
  { id: 22, cat: "vocab", term: "Pinnacle", def: "the highest point", note: "e.g., Reaching the summit marked the pinnacle of the climb." },
  { id: 23, cat: "vocab", term: "Predecessor", def: "someone who held a position before another person", note: "e.g., The new coach followed a successful predecessor." },
  { id: 24, cat: "vocab", term: "Refute", def: "to prove something false", note: "e.g., Data refuted the inaccurate claim." },
  { id: 25, cat: "vocab", term: "Scorn", def: "open disrespect or contempt", note: "e.g., He looked on the unfair rule with scorn." },
  { id: 26, cat: "vocab", term: "Scrupulous", def: "extremely careful, thorough, and honest", note: "e.g., Scrupulous fact-checking prevents errors." },
  { id: 27, cat: "vocab", term: "Sheer", def: "complete; total; nothing but", note: "e.g., They won by sheer determination." },
  { id: 28, cat: "vocab", term: "Squalid", def: "very dirty and run-down", note: "e.g., The abandoned shed was in squalid condition." },
  { id: 29, cat: "vocab", term: "Tentative", def: "uncertain; not yet final", note: "e.g., We made a tentative plan for Saturday." },
  { id: 30, cat: "vocab", term: "Ubiquitous", def: "found everywhere", note: "e.g., Smartphones have become ubiquitous." },

  { id: 31, cat: "roots", term: "mort", def: "death", note: "Examples: mortal, mortician, mortality" },
  { id: 32, cat: "roots", term: "multi", def: "many", note: "Examples: multitude, multiply" },
  { id: 33, cat: "roots", term: "ped", def: "foot", note: "Examples: pedal, pedicure, centipede" },
  { id: 34, cat: "roots", term: "pell / puls", def: "push", note: "Examples: compel, propel, pulse" },
  { id: 35, cat: "roots", term: "pend / pens", def: "hanging", note: "Examples: pendant, pendulum, depend" },
  { id: 36, cat: "roots", term: "plic / plex", def: "interweave; fold", note: "Examples: complicate, duplicate, complex" },
  { id: 37, cat: "roots", term: "port", def: "carry", note: "Examples: transport, portable, export" },
  { id: 38, cat: "roots", term: "post", def: "after", note: "Examples: postscript, postwar, posterity" },
  { id: 39, cat: "roots", term: "rect", def: "straight", note: "Examples: rectangle, erect, direct" },
  { id: 40, cat: "roots", term: "rupt", def: "break", note: "Examples: erupt, rupture, bankrupt" },
  { id: 41, cat: "roots", term: "scribe / script", def: "write", note: "Examples: describe, manuscript, prescription" },
  { id: 42, cat: "roots", term: "sect", def: "cut", note: "Examples: section, bisect, insect" },
  { id: 43, cat: "roots", term: "solv / solu", def: "loosen", note: "Examples: solution, solvent, resolve" },
  { id: 44, cat: "roots", term: "spec / spic", def: "see", note: "Examples: spectator, inspect, conspicuous" },
  { id: 45, cat: "roots", term: "tact / tang", def: "touch", note: "Examples: contact, tactful, tangent" },
  { id: 46, cat: "roots", term: "term", def: "end", note: "Examples: terminate, determine, exterminate" },
  { id: 47, cat: "roots", term: "tract", def: "pull, drag", note: "Examples: tractor, attract, distract" },
  { id: 48, cat: "roots", term: "vers / vert", def: "turn", note: "Examples: reverse, convert, divert" },
  { id: 49, cat: "roots", term: "viv / vit", def: "live", note: "Examples: vivid, revive, vitamin" },
  { id: 50, cat: "roots", term: "voc", def: "voice", note: "Examples: vocation, provoke, vociferous" },
  { id: 51, cat: "roots", term: "intra", def: "inside, within", note: "Examples: intrastate, intranet" },
  { id: 52, cat: "roots", term: "endo", def: "inside, within", note: "Examples: endoskeleton, endoscope" },
  { id: 53, cat: "roots", term: "ad / ac / ag / at", def: "to, toward", note: "Examples: adhere, accept, aggressive, attend" },
  { id: 54, cat: "roots", term: "inter", def: "between, among", note: "Examples: international, intermission, interact" },
  { id: 55, cat: "roots", term: "epi", def: "upon", note: "Examples: epidermis, epicenter, epilogue" },

  { id: 56, cat: "poetic", term: "Alliteration", def: "repeated beginning consonant sounds", note: "Slows or speeds a line; links ideas; creates emphasis." },
  { id: 57, cat: "poetic", term: "Allusion", def: "a reference to a famous story, person, or event", note: "Adds layers of meaning by borrowing a familiar story." },
  { id: 58, cat: "poetic", term: "Assonance", def: "repeated vowel sounds", note: "Creates mood (long vowels slow and soften)." },
  { id: 59, cat: "poetic", term: "Consonance", def: "repeated consonant sounds inside or at the end of words", note: "Creates rhythm, harshness, or unity." },
  { id: 60, cat: "poetic", term: "Diction", def: "word choice", note: "Sets voice, tone, and formality." },
  { id: 61, cat: "poetic", term: "Haiku", def: "a 3-line poem, usually 5-7-5 syllables", note: "Captures a single moment, often in nature." },
  { id: 62, cat: "poetic", term: "Hyperbole", def: "exaggeration", note: "Stresses intensity or creates humor." },
  { id: 63, cat: "poetic", term: "Imagery", def: "sensory language", note: "Lets the reader experience the scene." },
  { id: 64, cat: "poetic", term: "Metaphor", def: "a comparison without like or as", note: "Reveals a new way of seeing the subject." },
  { id: 65, cat: "poetic", term: "Onomatopoeia", def: "words that imitate sounds", note: "Makes the scene audible." },
  { id: 66, cat: "poetic", term: "Personification", def: "human traits given to non-human things", note: "Makes abstract forces feel alive or threatening." },
  { id: 67, cat: "poetic", term: "Rhyme Scheme", def: "the pattern of end rhymes", note: "Creates structure; groups ideas." },
  { id: 68, cat: "poetic", term: "Simile", def: "a comparison using like or as", note: "Makes an unfamiliar idea concrete." },
  { id: 69, cat: "poetic", term: "Sonnet", def: "a 14-line poem, usually iambic pentameter, with a set rhyme scheme", note: "Builds an argument that turns at the volta." },
  { id: 70, cat: "poetic", term: "Stanza", def: "a group of lines", note: "Organizes ideas, like a paragraph." },
  { id: 71, cat: "poetic", term: "Symbolism", def: "an object standing for a larger idea", note: "Carries theme in a concrete image." },
  { id: 72, cat: "poetic", term: "Theme", def: "the central message about life", note: "The poem's insight." },
  { id: 73, cat: "poetic", term: "Tone", def: "the writer's attitude", note: "Shapes how we feel about the subject." }
];

const STORAGE_KEY = "eng9_midterm_study_v1";
let state = loadState();
let currentCat = "all";
let weakOnly = false;
let currentQuestion = null;
let answered = false;

function defaultState() {
  const mastery = {};
  for (const item of ITEMS) {
    mastery[item.id] = { right: 0, wrong: 0 };
  }
  return { score: 0, streak: 0, mastery };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      score: Number(parsed.score) || 0,
      streak: Number(parsed.streak) || 0,
      mastery: { ...base.mastery, ...(parsed.mastery || {}) }
    };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getPool() {
  let pool = ITEMS.filter((it) => currentCat === "all" || it.cat === currentCat);
  if (weakOnly) {
    const weak = pool.filter((it) => {
      const m = state.mastery[it.id];
      return m.right < 2 || m.wrong > 0;
    });
    if (weak.length > 0) pool = weak;
  }
  return pool;
}

function pickWeightedItem(pool) {
  const weights = pool.map((it) => {
    const m = state.mastery[it.id];
    if (m.wrong > m.right) return 5;
    if (m.right === 0) return 3;
    if (m.right === 1) return 2;
    return 1;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestion() {
  answered = false;
  const pool = getPool();
  const target = pickWeightedItem(pool);

  const sameCatPool = ITEMS.filter((it) => it.cat === target.cat && it.id !== target.id);
  const distractors = shuffle(sameCatPool).slice(0, 3);

  const reverse = Math.random() < 0.4;
  const choices = shuffle([target, ...distractors]);

  currentQuestion = { target, choices, reverse };
  renderQuestion();
}

function catLabel(cat) {
  if (cat === "vocab") return "Vocabulary";
  if (cat === "roots") return "Roots & Affixes";
  return "Poetic Devices";
}

function renderQuestion() {
  const { target, choices, reverse } = currentQuestion;
  document.getElementById("itemNumLabel").textContent = `Item #${target.id} of 73`;
  document.getElementById("modeVal").textContent = reverse ? "Term Hunt" : "Clue Match";

  const badge = document.getElementById("catBadge");
  badge.textContent = catLabel(target.cat);
  badge.className = "badge " + (target.cat === "vocab" ? "" : target.cat);

  if (reverse) {
    document.getElementById("promptTitle").textContent = target.def;
    document.getElementById("promptSub").textContent =
      target.cat === "roots"
        ? "Which root or affix has this meaning?"
        : target.cat === "poetic"
        ? "Which literary or poetic device matches this description?"
        : "Which vocabulary word matches this definition?";
  } else {
    document.getElementById("promptTitle").textContent = target.term;
    document.getElementById("promptSub").textContent =
      target.cat === "roots"
        ? "Select the meaning of this root/affix:"
        : target.cat === "poetic"
        ? "Select what this literary/poetic device means:"
        : "Select the best definition:";
  }

  const optionsBox = document.getElementById("optionsBox");
  optionsBox.innerHTML = "";
  const keys = ["1", "2", "3", "4"];

  choices.forEach((choice, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.dataset.id = choice.id;
    btn.innerHTML = `<span class="opt-key">${keys[idx]}</span><span>${reverse ? choice.term : choice.def}</span>`;
    btn.addEventListener("click", () => handleAnswer(choice.id, btn));
    optionsBox.appendChild(btn);
  });

  const fb = document.getElementById("feedbackBox");
  fb.classList.remove("show");
  document.getElementById("nextBtn").disabled = true;
  updateHud();
}

function handleAnswer(chosenId, clickedBtn) {
  if (answered) return;
  answered = true;

  const { target } = currentQuestion;
  const isCorrect = chosenId === target.id;
  const m = state.mastery[target.id];

  const allBtns = [...document.querySelectorAll(".option-btn")];
  allBtns.forEach((b) => {
    b.disabled = true;
    if (Number(b.dataset.id) === target.id) {
      b.classList.add("correct");
    }
  });

  const fb = document.getElementById("feedbackBox");
  const fbHead = document.getElementById("feedbackHead");
  const fbDetail = document.getElementById("feedbackDetail");

  if (isCorrect) {
    m.right += 1;
    state.streak += 1;
    const mult = Math.min(4, 1 + Math.floor(state.streak / 3));
    state.score += 10 * mult;
    fbHead.textContent = `Correct! (+${10 * mult} pts, ${mult}x streak)`;
    fbHead.className = "feedback-head good";
  } else {
    m.wrong += 1;
    state.streak = 0;
    clickedBtn.classList.add("wrong");
    fbHead.textContent = `Not quite — #${target.id} ${target.term}`;
    fbHead.className = "feedback-head bad";
  }

  fbDetail.textContent = `${target.term}: ${target.def}. ${target.note}`;
  fb.classList.add("show");
  document.getElementById("nextBtn").disabled = false;

  saveState();
  updateHud();
}

function updateHud() {
  document.getElementById("scoreVal").textContent = state.score;
  document.getElementById("streakVal").textContent = state.streak;

  const masteredCount = ITEMS.filter((it) => state.mastery[it.id].right >= 2).length;
  document.getElementById("masteredVal").textContent = `${masteredCount} / ${ITEMS.length}`;

  const pct = Math.round((masteredCount / ITEMS.length) * 100);
  document.getElementById("pctLabel").textContent = `${pct}%`;
  document.getElementById("progressFill").style.width = `${pct}%`;
}

document.querySelectorAll("#categoryGroup button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#categoryGroup button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCat = btn.dataset.cat;
    buildQuestion();
  });
});

document.getElementById("weakOnlyBtn").addEventListener("click", (e) => {
  weakOnly = !weakOnly;
  e.currentTarget.classList.toggle("active", weakOnly);
  e.currentTarget.textContent = weakOnly ? "Weak Terms: ON" : "Practice Weak Only";
  buildQuestion();
});

document.getElementById("nextBtn").addEventListener("click", buildQuestion);

document.getElementById("resetProgressBtn").addEventListener("click", () => {
  state = defaultState();
  saveState();
  buildQuestion();
});

document.addEventListener("keydown", (e) => {
  if (["1", "2", "3", "4"].includes(e.key) && !answered) {
    const idx = Number(e.key) - 1;
    const btn = document.querySelectorAll(".option-btn")[idx];
    if (btn) btn.click();
  } else if (e.key === "Enter" && answered) {
    document.getElementById("nextBtn").click();
  }
});

buildQuestion();