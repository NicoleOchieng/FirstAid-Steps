/* ============================================================
   FirstLine — interactive first aid guide
   A small data-driven decision-tree engine: each scenario is a
   tree of "question" and "action" nodes. The render functions
   below don't know anything about choking vs burns vs CPR —
   they just walk whatever tree they're given. Add a new
   scenario by adding a new object to SCENARIOS.
   ============================================================ */

/* ---------- Icons (shared stroke style) ---------- */
const ICONS = {
  choking: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v6a3 3 0 0 0 6 0V3"/><path d="M6 21c0-3.5 2.5-6 6-6s6 2.5 6 6"/><line x1="4" y1="11" x2="20" y2="11"/></svg>`,
  bleeding: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C12 2 5 11 5 15.5A7 7 0 0 0 19 15.5C19 11 12 2 12 2Z"/></svg>`,
  burns: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1 3-3 4-3 7a3 3 0 0 0 6 0c0-1-.5-2-1-2.5 1.5 1 2.5 3 2.5 5a5.5 5.5 0 0 1-11 0C5.5 8 8 5 12 2Z"/></svg>`,
  allergic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="7.8" y2="7.8"/><line x1="16.2" y1="16.2" x2="19.1" y2="19.1"/><line x1="4.9" y1="19.1" x2="7.8" y2="16.2"/><line x1="16.2" y1="7.8" x2="19.1" y2="4.9"/></svg>`,
  cpr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.35-9.5-9C.8 8.5 2 4.5 6 4.5c2 0 3.3 1.2 4 2.3.7-1.1 2-2.3 4-2.3 4 0 5.2 4 3.5 7.5C19 16.65 12 21 12 21Z"/><polyline points="4 12 8 12 9.5 9 11 15 12.5 11 14 12 20 12"/></svg>`,
  seizure: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a5 5 0 0 0-5 5c0 1-1 1.2-1 2.5C6 12 7 12.3 7 13.5 7 16 8.5 18 9 19c.3.7 1 1 2 1h2c1 0 1.7-.3 2-1 .5-1 2-3 2-5.5 0-1.2 1-1.5 1-3A5 5 0 0 0 12 3Z"/><polyline points="9 11 10.5 9 12 13 13.5 10 15 11"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
};

/* ---------- Scenario data ---------- */
const SCENARIOS = {

  choking: {
    name: "Choking",
    summary: "Airway blocked, can't breathe normally",
    icon: "choking",
    start: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Can the person cough, speak, or make sounds?",
        options: [
          { label: "Yes — coughing or speaking", next: "a_mild" },
          { label: "No — silent, can't breathe, or turning blue", next: "q2" }
        ]
      },
      a_mild: {
        type: "action",
        urgency: "caution",
        title: "Encourage coughing",
        steps: [
          "Stay calm and stay with them.",
          "Encourage them to keep coughing — that's the body clearing the airway on its own.",
          "Don't slap their back or interfere while they can still cough or breathe.",
          "Watch closely. If coughing stops working or breathing gets worse, treat it as a severe blockage right away."
        ],
        note: "If symptoms worsen — they go silent, can't breathe, or turn blue — move straight to the severe-blockage steps.",
        callEmergency: false
      },
      q2: {
        type: "question",
        text: "Is the person an infant under 1 year old?",
        options: [
          { label: "Yes, an infant", next: "a_infant" },
          { label: "No, a child or adult", next: "a_severe" }
        ]
      },
      a_infant: {
        type: "action",
        urgency: "critical",
        title: "Clear an infant's airway",
        callEmergency: true,
        steps: [
          "Have someone call emergency services right away — or call yourself on speaker.",
          "Hold the infant face-down along your forearm, supporting the head and jaw, head lower than chest.",
          "Give up to 5 firm back blows between the shoulder blades with the heel of your hand.",
          "If the object doesn't come out, turn the infant face-up and give up to 5 chest thrusts with two fingers on the breastbone.",
          "Repeat back blows and chest thrusts until the object clears or the infant becomes unresponsive.",
          "If the infant becomes unresponsive, begin infant CPR immediately."
        ],
        note: "Never perform abdominal thrusts on an infant."
      },
      a_severe: {
        type: "action",
        urgency: "critical",
        title: "Clear the airway",
        callEmergency: true,
        steps: [
          "Call emergency services right away, or have someone else call while you help.",
          "Stand behind the person and lean them slightly forward.",
          "Give 5 firm back blows between the shoulder blades with the heel of your hand.",
          "If that doesn't work, give 5 abdominal thrusts (Heimlich maneuver): fist just above the navel, grasp with your other hand, pull sharply inward and upward.",
          "Alternate 5 back blows and 5 abdominal thrusts until the object clears or the person becomes unresponsive.",
          "If they become unresponsive, lower them to the ground and begin CPR."
        ],
        note: "If you're alone and they become unresponsive, make sure emergency services have been called before starting CPR."
      }
    }
  },

  bleeding: {
    name: "Severe bleeding",
    summary: "Cuts, wounds, blood loss",
    icon: "bleeding",
    start: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Is the blood spurting, pulsing, or soaking through cloth faster than you can blot it?",
        options: [
          { label: "Yes — heavy or spurting", next: "a_severe" },
          { label: "No — steady but slower", next: "q2" }
        ]
      },
      q2: {
        type: "question",
        text: "Is the wound deep or large, has something embedded in it, or still bleeding after 10 minutes of firm pressure?",
        options: [
          { label: "Yes", next: "a_moderate" },
          { label: "No, it's a smaller surface wound", next: "a_minor" }
        ]
      },
      a_severe: {
        type: "action",
        urgency: "critical",
        title: "Control severe bleeding",
        callEmergency: true,
        steps: [
          "Call emergency services immediately, or have someone else call.",
          "Press down hard on the wound with a clean cloth or your hand — don't stop to check if it's working.",
          "Keep steady, firm pressure. If blood soaks through, add more cloth on top — don't remove the first layer.",
          "If possible, raise the injured area above the level of the heart.",
          "If bleeding doesn't slow and you're trained to use one, a tourniquet above the wound can be a last resort.",
          "Keep the person warm and still, and watch for signs of shock — pale skin, rapid breathing, confusion."
        ]
      },
      a_moderate: {
        type: "action",
        urgency: "caution",
        title: "Bleeding that needs medical care",
        callEmergency: true,
        steps: [
          "Apply firm, direct pressure with a clean cloth for a full 10 minutes without checking.",
          "Don't remove any embedded object — pad around it and press on the sides instead.",
          "If bleeding continues, soaks through, or the wound is deep or gaping, get medical care or call emergency services.",
          "Keep the wound raised above heart level if you can while you arrange care."
        ]
      },
      a_minor: {
        type: "action",
        urgency: "safe",
        title: "Manage a minor wound",
        callEmergency: false,
        steps: [
          "Wash your hands, then rinse the wound gently with clean water.",
          "Apply gentle pressure with a clean cloth until bleeding stops.",
          "Apply an antiseptic if you have one, then cover with a clean bandage.",
          "Watch for signs of infection over the next few days — increasing redness, warmth, swelling, or pus — and see a doctor if they appear."
        ]
      }
    }
  },

  burns: {
    name: "Burns",
    summary: "Heat, scald, or chemical burns",
    icon: "burns",
    start: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Is the burn larger than the person's palm, on the face, hands, joints, or genitals — or does it look white, charred, or leathery?",
        options: [
          { label: "Yes", next: "a_major" },
          { label: "No, it's smaller and localized", next: "q2" }
        ]
      },
      q2: {
        type: "question",
        text: "Is the skin blistering?",
        options: [
          { label: "Yes, there are blisters", next: "a_blister" },
          { label: "No, just red and sore", next: "a_minor" }
        ]
      },
      a_major: {
        type: "action",
        urgency: "critical",
        title: "Get emergency care",
        callEmergency: true,
        steps: [
          "Call emergency services right away.",
          "Don't remove clothing that's stuck to the burn.",
          "Cover the area loosely with a clean, dry cloth or non-stick dressing — don't apply ice, butter, or ointments.",
          "If jewelry or clothing near the area isn't stuck, remove it before swelling starts.",
          "Keep the person warm and watch for signs of shock while you wait for help."
        ]
      },
      a_blister: {
        type: "action",
        urgency: "caution",
        title: "Cool and protect the burn",
        callEmergency: false,
        tool: "burn-timer",
        steps: [
          "Cool the burn under cool (not icy) running water for 20 minutes.",
          "Remove rings or tight items near the area before it swells.",
          "Don't pop any blisters — they protect the wound from infection.",
          "Cover loosely with a clean, non-stick dressing.",
          "See a doctor if the burn covers a large area, is on a sensitive spot, or shows signs of infection."
        ]
      },
      a_minor: {
        type: "action",
        urgency: "safe",
        title: "Cool a minor burn",
        callEmergency: false,
        tool: "burn-timer",
        steps: [
          "Cool the burn under cool running water for 20 minutes — this is the single most effective first step.",
          "Don't use ice, butter, or oily ointments.",
          "Once cooled, you can cover it loosely with a clean dressing if it's likely to rub against clothing.",
          "A pain reliever can help — follow the label instructions for the person's age.",
          "See a doctor if it doesn't improve in a few days or starts looking infected."
        ]
      }
    }
  },

  allergic: {
    name: "Allergic reaction",
    summary: "Possible anaphylaxis",
    icon: "allergic",
    start: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Is there trouble breathing, swelling of the face/lips/throat, dizziness, or widespread hives after an allergen exposure?",
        options: [
          { label: "Yes, one or more of these", next: "a_severe" },
          { label: "No, just mild itching or a small rash", next: "a_mild" }
        ]
      },
      a_severe: {
        type: "action",
        urgency: "critical",
        title: "Treat a severe reaction (anaphylaxis)",
        callEmergency: true,
        steps: [
          "Call emergency services immediately — anaphylaxis can become life-threatening within minutes.",
          "If they carry an epinephrine auto-injector, help them use it right away, following the device's instructions.",
          "Have them lie flat with legs raised, unless they're struggling to breathe — then let them sit in a comfortable position.",
          "If symptoms don't improve and a second auto-injector is available, a second dose can be given after 5–15 minutes.",
          "Stay with them and be ready to begin CPR if they stop breathing or become unresponsive.",
          "Even if symptoms improve, they still need emergency evaluation — reactions can return."
        ]
      },
      a_mild: {
        type: "action",
        urgency: "caution",
        title: "Watch a mild reaction closely",
        callEmergency: false,
        steps: [
          "Move them away from the suspected allergen.",
          "An antihistamine can help with itching or mild hives — follow the label instructions.",
          "Stay with them for at least 30–60 minutes; mild reactions can still progress.",
          "If breathing difficulty, facial swelling, dizziness, or spreading hives develop, treat it as severe and call emergency services."
        ]
      }
    }
  },

  cpr: {
    name: "Unresponsive / CPR",
    summary: "Not responding, may not be breathing",
    icon: "cpr",
    start: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Is the person responsive — do they react to your voice or a gentle shake?",
        options: [
          { label: "Yes, they respond", next: "a_responsive" },
          { label: "No response", next: "q2" }
        ]
      },
      a_responsive: {
        type: "action",
        urgency: "safe",
        title: "Keep monitoring",
        callEmergency: false,
        steps: [
          "Stay with them and check what's wrong — ask what happened and look for visible injuries.",
          "If they're breathing normally but not fully alert, place them in the recovery position on their side.",
          "Call emergency services if their condition doesn't improve or you're unsure what's wrong.",
          "Keep checking their breathing and responsiveness until help arrives or they recover."
        ]
      },
      q2: {
        type: "question",
        text: "Are they breathing normally — chest rising, regular breaths?",
        options: [
          { label: "Yes, breathing normally", next: "a_breathing" },
          { label: "No, or you're not sure", next: "a_cpr" }
        ]
      },
      a_breathing: {
        type: "action",
        urgency: "caution",
        title: "Recovery position",
        callEmergency: true,
        steps: [
          "Call emergency services right away.",
          "Gently roll them onto their side into the recovery position, tilting the head back slightly to keep the airway open.",
          "Stay with them and keep checking their breathing continuously.",
          "Be ready to start CPR immediately if breathing stops or becomes abnormal."
        ]
      },
      a_cpr: {
        type: "action",
        urgency: "critical",
        title: "Start CPR",
        callEmergency: true,
        tool: "cpr",
        steps: [
          "Call emergency services immediately, or have someone else call while you start.",
          "Lay them flat on their back on a firm surface.",
          "Place the heel of one hand on the center of the chest, the other hand on top, fingers interlaced.",
          "Push hard and fast — about 2 inches deep, at 100–120 compressions per minute, letting the chest fully recoil between pushes.",
          "Continue compressions without stopping until help arrives, an AED is available, or the person starts breathing."
        ]
      }
    }
  },

  seizure: {
    name: "Seizure",
    summary: "Convulsions or loss of awareness",
    icon: "seizure",
    start: "q1",
    nodes: {
      q1: {
        type: "question",
        text: "Has it lasted longer than 5 minutes, is it their first seizure, or are they injured, pregnant, or not breathing normally afterward?",
        options: [
          { label: "Yes, one or more of these", next: "a_severe" },
          { label: "No, none of these apply", next: "a_typical" }
        ]
      },
      a_severe: {
        type: "action",
        urgency: "critical",
        title: "Get emergency help",
        callEmergency: true,
        steps: [
          "Call emergency services right away.",
          "Time the seizure if you can — this helps responders.",
          "Clear the area of anything that could cause injury, and cushion their head.",
          "Don't hold them down or put anything in their mouth.",
          "Once jerking movements stop, turn them onto their side to help keep the airway clear.",
          "Stay with them until help arrives, even if they seem to recover."
        ]
      },
      a_typical: {
        type: "action",
        urgency: "caution",
        title: "Support them through it",
        callEmergency: false,
        steps: [
          "Stay calm and stay with them — most seizures stop on their own within a few minutes.",
          "Clear the area of anything that could cause injury, and cushion their head with something soft.",
          "Don't hold them down or put anything in their mouth.",
          "Once movements stop, turn them gently onto their side and check their breathing.",
          "Stay until they're fully alert, and gently explain what happened — they may feel confused.",
          "Call emergency services if another seizure starts soon after, breathing doesn't return to normal, or this is unusual for them."
        ]
      }
    }
  }

};

const URGENCY_LABELS = {
  critical: "Seek emergency care now",
  caution: "Caution — monitor closely",
  safe: "Manage with care at home"
};

/* ---------- App state ---------- */
const state = {
  scenarioId: null,
  path: []   // [{ label, nodeId }]
};

/* ---------- DOM refs ---------- */
const introEl = document.getElementById("intro");
const gridEl = document.getElementById("scenario-select");
const flowEl = document.getElementById("flow");
const breadcrumbEl = document.getElementById("breadcrumb");
const nodeContainerEl = document.getElementById("node-container");
const backBtn = document.getElementById("back-btn");
const emergencyBtn = document.getElementById("emergency-btn");
const modalOverlay = document.getElementById("emergency-modal-overlay");
const modalCloseBtn = document.getElementById("modal-close-btn");

/* ---------- Scenario list ---------- */
function renderScenarioCards(){
  gridEl.innerHTML = "";
  Object.keys(SCENARIOS).forEach((id) => {
    const scenario = SCENARIOS[id];
    const card = document.createElement("button");
    card.type = "button";
    card.className = "scenario-card";
    card.innerHTML = `
      <span class="scenario-icon">${ICONS[scenario.icon]}</span>
      <span class="scenario-name">${scenario.name}</span>
      <span class="scenario-summary">${scenario.summary}</span>
    `;
    card.addEventListener("click", () => openScenario(id));
    gridEl.appendChild(card);
  });
}

/* ---------- Navigation ---------- */
function openScenario(id){
  const scenario = SCENARIOS[id];
  state.scenarioId = id;
  state.path = [{ label: scenario.name, nodeId: scenario.start }];
  showFlowView();
  renderCurrentNode();
}

function goToNode(nodeId, label){
  state.path.push({ label, nodeId });
  renderCurrentNode();
  nodeContainerEl.focus();
}

function jumpToPathIndex(i){
  state.path = state.path.slice(0, i + 1);
  renderCurrentNode();
}

function restartScenario(){
  const scenario = SCENARIOS[state.scenarioId];
  state.path = [{ label: scenario.name, nodeId: scenario.start }];
  renderCurrentNode();
}

function showFlowView(){
  introEl.classList.add("hidden");
  gridEl.classList.add("hidden");
  flowEl.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showScenarioList(){
  introEl.classList.remove("hidden");
  gridEl.classList.remove("hidden");
  flowEl.classList.add("hidden");
  state.scenarioId = null;
  state.path = [];
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Rendering ---------- */
function renderBreadcrumb(){
  breadcrumbEl.innerHTML = "";
  state.path.forEach((step, i) => {
    const isLast = i === state.path.length - 1;
    const crumb = document.createElement("button");
    crumb.type = "button";
    crumb.className = "crumb" + (isLast ? " current" : "");
    crumb.textContent = step.label;
    crumb.addEventListener("click", () => jumpToPathIndex(i));
    breadcrumbEl.appendChild(crumb);
  });
}

function renderCurrentNode(){
  const scenario = SCENARIOS[state.scenarioId];
  const current = state.path[state.path.length - 1];
  const node = scenario.nodes[current.nodeId];

  renderBreadcrumb();
  nodeContainerEl.innerHTML = "";

  if (node.type === "question") {
    nodeContainerEl.appendChild(buildQuestionCard(node));
  } else {
    nodeContainerEl.appendChild(buildActionCard(node));
  }
}

function buildQuestionCard(node){
  const card = document.createElement("div");
  card.className = "question-card";

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "Question";
  card.appendChild(eyebrow);

  const h2 = document.createElement("h2");
  h2.textContent = node.text;
  card.appendChild(h2);

  if (node.help){
    const help = document.createElement("p");
    help.className = "question-help";
    help.textContent = node.help;
    card.appendChild(help);
  }

  const optionsList = document.createElement("div");
  optionsList.className = "options-list";
  optionsList.setAttribute("role", "group");
  optionsList.setAttribute("aria-label", "Choose an answer");

  node.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `<span>${opt.label}</span><span class="arrow" aria-hidden="true">${ICONS.arrow}</span>`;
    btn.addEventListener("click", () => goToNode(opt.next, opt.label));
    optionsList.appendChild(btn);
  });

  card.appendChild(optionsList);
  return card;
}

function buildActionCard(node){
  const card = document.createElement("div");
  card.className = `action-card urgency-${node.urgency}`;

  const header = document.createElement("div");
  header.className = "action-header";
  header.innerHTML = `
    <p class="eyebrow">${URGENCY_LABELS[node.urgency]}</p>
    <h2>${node.title}</h2>
  `;
  card.appendChild(header);

  const body = document.createElement("div");
  body.className = "action-body";

  const stepsList = document.createElement("ul");
  stepsList.className = "steps-list";
  node.steps.forEach((stepText, i) => {
    const li = document.createElement("li");
    li.className = "step-item";
    li.innerHTML = `
      <span class="step-check" aria-hidden="true">${ICONS.check}</span>
      <span class="step-text">${stepText}</span>
    `;
    li.addEventListener("click", () => li.classList.toggle("checked"));
    stepsList.appendChild(li);
  });
  body.appendChild(stepsList);

  if (node.note){
    const note = document.createElement("p");
    note.className = "action-note";
    note.textContent = node.note;
    body.appendChild(note);
  }

  if (node.callEmergency){
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emergency-btn-inline";
    btn.innerHTML = `<span class="emergency-pulse" aria-hidden="true"></span> Call Emergency Services`;
    btn.addEventListener("click", openEmergencyModal);
    body.appendChild(btn);
  }

  if (node.tool === "cpr"){
    body.appendChild(buildCprTool());
  }
  if (node.tool === "burn-timer"){
    body.appendChild(buildBurnTimer());
  }

  const footerActions = document.createElement("div");
  footerActions.className = "action-footer-actions";

  const restartBtn = document.createElement("button");
  restartBtn.type = "button";
  restartBtn.className = "text-btn";
  restartBtn.textContent = "Start this guide over";
  restartBtn.addEventListener("click", restartScenario);

  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = "text-btn";
  allBtn.textContent = "All situations";
  allBtn.addEventListener("click", showScenarioList);

  footerActions.appendChild(restartBtn);
  footerActions.appendChild(allBtn);
  body.appendChild(footerActions);

  card.appendChild(body);
  return card;
}

/* ---------- CPR compression-pace helper ---------- */
function buildCprTool(){
  const box = document.createElement("div");
  box.className = "tool-box";

  let intervalId = null;
  let count = 0;
  let audioCtx = null;

  box.innerHTML = `
    <h3>Compression pace helper</h3>
    <div class="beat-row">
      <div class="beat-dot" id="cpr-dot"></div>
      <span class="beat-count" id="cpr-count">0 compressions</span>
    </div>
    <div class="tool-controls">
      <button type="button" class="tool-btn" id="cpr-toggle">Start beat</button>
    </div>
    <p class="tool-hint">Aim for 100–120 per minute, about 2 inches deep. This plays a steady beat to help you keep pace — it doesn't replace real CPR training.</p>
  `;

  const dot = box.querySelector("#cpr-dot");
  const countEl = box.querySelector("#cpr-count");
  const toggleBtn = box.querySelector("#cpr-toggle");

  function beep(){
    try{
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = 880;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.12);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.13);
    } catch(e){ /* audio not available — visuals still work */ }
  }

  function tick(){
    count++;
    countEl.textContent = `${count} compression${count === 1 ? "" : "s"}`;
    dot.classList.remove("beating");
    void dot.offsetWidth; // restart animation
    dot.classList.add("beating");
    beep();
  }

  toggleBtn.addEventListener("click", () => {
    if (intervalId){
      clearInterval(intervalId);
      intervalId = null;
      toggleBtn.textContent = "Start beat";
    } else {
      tick();
      intervalId = setInterval(tick, 545); // ~110 bpm
      toggleBtn.textContent = "Stop beat";
    }
  });

  return box;
}

/* ---------- Burn cooling timer ---------- */
function buildBurnTimer(){
  const box = document.createElement("div");
  box.className = "tool-box";

  let remaining = 20 * 60;
  let intervalId = null;

  box.innerHTML = `
    <h3>20-minute cooling timer</h3>
    <div class="timer-display" id="burn-display">20:00</div>
    <div class="tool-controls">
      <button type="button" class="tool-btn" id="burn-start">Start</button>
      <button type="button" class="tool-btn" id="burn-reset">Reset</button>
    </div>
  `;

  const display = box.querySelector("#burn-display");
  const startBtn = box.querySelector("#burn-start");
  const resetBtn = box.querySelector("#burn-reset");

  function format(){
    const m = Math.floor(remaining / 60).toString().padStart(2, "0");
    const s = (remaining % 60).toString().padStart(2, "0");
    display.textContent = `${m}:${s}`;
  }

  function tick(){
    remaining--;
    if (remaining <= 0){
      clearInterval(intervalId);
      intervalId = null;
      display.textContent = "Done";
      startBtn.textContent = "Start";
      return;
    }
    format();
  }

  startBtn.addEventListener("click", () => {
    if (intervalId){
      clearInterval(intervalId);
      intervalId = null;
      startBtn.textContent = "Resume";
    } else {
      intervalId = setInterval(tick, 1000);
      startBtn.textContent = "Pause";
    }
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
    remaining = 20 * 60;
    format();
    startBtn.textContent = "Start";
  });

  return box;
}

/* ---------- Emergency modal ---------- */
function openEmergencyModal(){
  modalOverlay.classList.add("open");
  modalCloseBtn.focus();
}
function closeEmergencyModal(){
  modalOverlay.classList.remove("open");
}

/* ---------- ECG strip ---------- */
function buildEcgPoints(repeats, unitWidth, height, baseline){
  const pts = [];
  let x = 0;
  for (let i = 0; i < repeats; i++){
    pts.push(`${x},${baseline}`);
    pts.push(`${x + 20},${baseline}`);
    pts.push(`${x + 30},${baseline - 12}`);
    pts.push(`${x + 38},${baseline + 12}`);
    pts.push(`${x + 46},${baseline - 8}`);
    pts.push(`${x + 54},${baseline}`);
    x += unitWidth;
  }
  pts.push(`${x},${baseline}`);
  return pts.join(" ");
}

function setupEcgStrip(){
  const svg = document.getElementById("ecg-svg");
  const line = document.getElementById("ecg-line");
  const unitWidth = 150;
  const repeats = 8; // produces a double-length strip for a seamless loop
  const totalWidth = unitWidth * repeats;
  svg.setAttribute("viewBox", `0 0 ${totalWidth} 40`);
  line.setAttribute("points", buildEcgPoints(repeats, unitWidth, 40, 20));
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderScenarioCards();
  setupEcgStrip();

  backBtn.addEventListener("click", showScenarioList);
  emergencyBtn.addEventListener("click", openEmergencyModal);
  modalCloseBtn.addEventListener("click", closeEmergencyModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeEmergencyModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("open")) closeEmergencyModal();
  });
});
