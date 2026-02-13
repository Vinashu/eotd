const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const statBarricade = document.getElementById("stat-barricade");
const statCar = document.getElementById("stat-car");
const statKills = document.getElementById("stat-kills");
const statLawn = document.getElementById("stat-lawn");
const statRound = document.getElementById("stat-round");
const statPhase = document.getElementById("stat-phase");
const meterHp = document.getElementById("meter-hp");
const meterCar = document.getElementById("meter-car");
const meterKills = document.getElementById("meter-kills");
const logList = document.getElementById("log-list");

const buttonSetup = document.getElementById("btn-setup");
const buttonSpawn = document.getElementById("btn-spawn");
const buttonRoll = document.getElementById("btn-roll");
const buttonAttack = document.getElementById("btn-attack");
const buttonNext = document.getElementById("btn-next");
const mobileButtonSetup = document.getElementById("m-btn-setup");
const mobileButtonSpawn = document.getElementById("m-btn-spawn");
const mobileButtonRoll = document.getElementById("m-btn-roll");
const mobileButtonAttack = document.getElementById("m-btn-attack");
const mobileButtonNext = document.getElementById("m-btn-next");

const buttonPresetBalanced = document.getElementById("btn-preset-balanced");
const buttonPresetOffense = document.getElementById("btn-preset-offense");
const buttonPresetDefense = document.getElementById("btn-preset-defense");

const inputDiceLawn = document.getElementById("dice-lawn");
const inputDiceBarricade = document.getElementById("dice-barricade");
const inputDiceGarage = document.getElementById("dice-garage");
const diceStatus = document.getElementById("dice-status");
const assistantTip = document.getElementById("assistant-tip");

const rewardPanel = document.getElementById("reward-panel");

const assetConfig = {
  zombies: ["assets/images/zombies/zombie_token_01.png"],
  barricade: ["assets/images/barricade/barricade_state_01.png"],
  car: ["assets/images/car/car_state_01.png"],
  dice: ["assets/images/dice/dice_set_01.png"]
};

const atlasConfig = {
  zombies: { cols: 4, rows: 3, frameCount: 12 },
  barricade: { cols: 2, rows: 3, frameCount: 6 },
  car: { cols: 4, rows: 2, frameCount: 8 },
  dice: { cols: 3, rows: 1, frameCount: 3 }
};

const assets = {
  zombies: [],
  barricade: [],
  car: [],
  dice: []
};

const state = {
  maxBarricadeHp: 10,
  round: 1,
  phase: "Setup",
  barricadeHp: 10,
  carFixSteps: 0,
  zombiesKilled: 0,
  lawnZombies: 1,
  skipNextSpawn: false,
  won: false,
  lost: false,
  assignedDice: { lawn: 0, barricade: 0, garage: 0 },
  lastRoll: { lawn: [], barricade: [], garage: [] },
  logs: []
};

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image;
}

function loadAssets() {
  Object.keys(assetConfig).forEach((group) => {
    assets[group] = assetConfig[group].map((src) => loadImage(src));
  });

  const allImages = Object.values(assets).flat();
  allImages.forEach((image) => {
    image.addEventListener("load", drawBoard);
    image.addEventListener("error", drawBoard);
  });
}

function drawImageContain(image, x, y, width, height) {
  if (!image || !image.complete || image.naturalWidth === 0) {
    return false;
  }

  const imageRatio = image.naturalWidth / image.naturalHeight;
  const boxRatio = width / height;

  let drawWidth = width;
  let drawHeight = height;
  if (imageRatio > boxRatio) {
    drawHeight = width / imageRatio;
  } else {
    drawWidth = height * imageRatio;
  }

  const drawX = x + (width - drawWidth) / 2;
  const drawY = y + (height - drawHeight) / 2;
  ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
  return true;
}

function drawAtlasFrameContain(image, atlas, frameIndex, x, y, width, height) {
  if (!image || !image.complete || image.naturalWidth === 0) {
    return false;
  }

  const safeAtlas = atlas || { cols: 1, rows: 1, frameCount: 1 };
  const cols = Math.max(1, safeAtlas.cols);
  const rows = Math.max(1, safeAtlas.rows);
  const maxFrame = Math.max(1, safeAtlas.frameCount || cols * rows);
  const safeFrame = Math.max(0, Math.min(maxFrame - 1, frameIndex));

  const frameWidth = image.naturalWidth / cols;
  const frameHeight = image.naturalHeight / rows;

  const sx = (safeFrame % cols) * frameWidth;
  const sy = Math.floor(safeFrame / cols) * frameHeight;

  const imageRatio = frameWidth / frameHeight;
  const boxRatio = width / height;

  let drawWidth = width;
  let drawHeight = height;
  if (imageRatio > boxRatio) {
    drawHeight = width / imageRatio;
  } else {
    drawWidth = height * imageRatio;
  }

  const drawX = x + (width - drawWidth) / 2;
  const drawY = y + (height - drawHeight) / 2;

  ctx.drawImage(image, sx, sy, frameWidth, frameHeight, drawX, drawY, drawWidth, drawHeight);
  return true;
}

function clampFrame(frame, atlas) {
  const maxFrame = Math.max(1, atlas.frameCount) - 1;
  return Math.max(0, Math.min(maxFrame, frame));
}

function frameFromRatio(ratio, atlas) {
  const safeRatio = Math.max(0, Math.min(1, ratio));
  return clampFrame(Math.round(safeRatio * (atlas.frameCount - 1)), atlas);
}

function getBarricadeImage() {
  if (!assets.barricade.length) {
    return null;
  }
  return assets.barricade[0];
}

function getBarricadeFrame() {
  const hpRatio = state.barricadeHp / state.maxBarricadeHp;
  const damageRatio = 1 - hpRatio;
  return frameFromRatio(damageRatio, atlasConfig.barricade);
}

function getCarImage() {
  if (!assets.car.length) {
    return null;
  }
  return assets.car[0];
}

function getCarFrame() {
  const repairRatio = state.carFixSteps / 10;
  return frameFromRatio(repairRatio, atlasConfig.car);
}

function getZombieImage(index) {
  if (!assets.zombies.length) {
    return null;
  }
  return assets.zombies[index % assets.zombies.length];
}

function getZombieFrame(index) {
  return clampFrame(index % atlasConfig.zombies.frameCount, atlasConfig.zombies);
}

function getDiceFrameForAssignment(diceAssigned) {
  const ratio = diceAssigned / 4;
  return frameFromRatio(ratio, atlasConfig.dice);
}

function setDicePreset(lawn, barricade, garage) {
  inputDiceLawn.value = String(lawn);
  inputDiceBarricade.value = String(barricade);
  inputDiceGarage.value = String(garage);
  syncDiceFromInputs();
  updateUi();
}

function getRecommendedAction() {
  if (state.won || state.lost) {
    return {
      tip: "Game ended. Press Reset Game to start a new run.",
      label: "Reset Game",
      enabled: true,
      run: setupGame
    };
  }

  if (state.phase.startsWith("Phase 1")) {
    return {
      tip: "Start the round by spawning zombies for current car progress.",
      label: "Run Phase 1: Spawn",
      enabled: true,
      run: runSpawnPhase
    };
  }

  if (state.phase.startsWith("Phase 2")) {
    const diceTotal = totalAssignedDice();
    if (diceTotal !== 4) {
      return {
        tip: `Assign exactly 4 dice before rolling. Current: ${diceTotal}/4.`,
        label: "Complete Dice Assignment",
        enabled: false,
        run: null
      };
    }
    return {
      tip: "Dice assignment is valid. Roll to resolve actions.",
      label: "Run Phase 3: Roll Actions",
      enabled: true,
      run: runRollPhase
    };
  }

  if (state.phase.startsWith("Phase 4")) {
    return {
      tip: "Resolve zombie attacks against the barricade.",
      label: "Run Phase 4: Zombie Attack",
      enabled: true,
      run: runAttackPhase
    };
  }

  if (state.phase.startsWith("Phase 5")) {
    return {
      tip: "Choose one reward to continue to the next round.",
      label: "Select Reward Below",
      enabled: false,
      run: null
    };
  }

  return {
    tip: "Use Reset Game to initialize the game state.",
    label: "Reset Game",
    enabled: true,
    run: setupGame
  };
}

function logEvent(message) {
  state.logs.unshift(message);
  if (state.logs.length > 14) {
    state.logs.pop();
  }
}

function setupGame() {
  state.round = 1;
  state.phase = "Phase 1: Spawn Zombie";
  state.barricadeHp = 10;
  state.carFixSteps = 0;
  state.zombiesKilled = 0;
  state.lawnZombies = 1;
  state.skipNextSpawn = false;
  state.won = false;
  state.lost = false;
  state.assignedDice = { lawn: 0, barricade: 0, garage: 0 };
  state.lastRoll = { lawn: [], barricade: [], garage: [] };
  state.logs = [];
  inputDiceLawn.value = "0";
  inputDiceBarricade.value = "0";
  inputDiceGarage.value = "0";
  logEvent("Game reset. Setup complete.");
  logEvent("Starting threat: 1 zombie on Lawn.");
  updateUi();
}

function spawnCountByCarFix() {
  if (state.carFixSteps <= 2) {
    return 1;
  }
  if (state.carFixSteps <= 5) {
    return 2;
  }
  if (state.carFixSteps <= 8) {
    return 3;
  }
  return 4;
}

function totalAssignedDice() {
  return state.assignedDice.lawn + state.assignedDice.barricade + state.assignedDice.garage;
}

function parseDiceInput(input) {
  const numeric = Number.parseInt(input.value, 10);
  if (Number.isNaN(numeric)) {
    return 0;
  }
  return Math.max(0, Math.min(4, numeric));
}

function syncDiceFromInputs() {
  state.assignedDice.lawn = parseDiceInput(inputDiceLawn);
  state.assignedDice.barricade = parseDiceInput(inputDiceBarricade);
  state.assignedDice.garage = parseDiceInput(inputDiceGarage);
  inputDiceLawn.value = String(state.assignedDice.lawn);
  inputDiceBarricade.value = String(state.assignedDice.barricade);
  inputDiceGarage.value = String(state.assignedDice.garage);
}

function rollDice(count) {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 6) + 1);
}

function countSuccesses(values, minimum) {
  return values.reduce((sum, value) => (value >= minimum ? sum + 1 : sum), 0);
}

function maybeEndGame() {
  if (state.carFixSteps >= 10) {
    state.won = true;
    state.phase = "Game End";
    logEvent("Victory! Car reached 100% fix.");
  }

  if (state.barricadeHp <= 0) {
    state.barricadeHp = 0;
    state.lost = true;
    state.phase = "Game End";
    logEvent("Defeat! Barricade collapsed.");
  }
}

function startNextRound() {
  state.round += 1;
  state.phase = "Phase 1: Spawn Zombie";
  state.assignedDice = { lawn: 0, barricade: 0, garage: 0 };
  state.lastRoll = { lawn: [], barricade: [], garage: [] };
  inputDiceLawn.value = "0";
  inputDiceBarricade.value = "0";
  inputDiceGarage.value = "0";
}

function runSpawnPhase() {
  if (state.won || state.lost) {
    return;
  }
  if (!state.phase.startsWith("Phase 1")) {
    logEvent("Spawn can only run in Phase 1.");
    updateUi();
    return;
  }

  if (state.skipNextSpawn) {
    state.skipNextSpawn = false;
    logEvent("Spawn skipped this round by reward C.");
  } else {
    const toSpawn = spawnCountByCarFix();
    state.lawnZombies += toSpawn;
    logEvent(`Spawned ${toSpawn} zombie(s).`);
  }

  state.phase = "Phase 2: Assign Action Dice";
  updateUi();
}

function runRollPhase() {
  if (state.won || state.lost) {
    return;
  }

  if (!state.phase.startsWith("Phase 2")) {
    logEvent("Roll actions only after spawn and dice assignment.");
    updateUi();
    return;
  }

  syncDiceFromInputs();
  if (totalAssignedDice() !== 4) {
    logEvent("Assign exactly 4 dice before rolling.");
    updateUi();
    return;
  }

  state.phase = "Phase 3: Play Actions";
  state.lastRoll = {
    lawn: rollDice(state.assignedDice.lawn),
    barricade: rollDice(state.assignedDice.barricade),
    garage: rollDice(state.assignedDice.garage)
  };

  const lawnSuccesses = countSuccesses(state.lastRoll.lawn, 3);
  const killed = Math.min(lawnSuccesses, state.lawnZombies);
  state.lawnZombies -= killed;
  state.zombiesKilled += killed;

  const barricadeRepairs = countSuccesses(state.lastRoll.barricade, 3);
  state.barricadeHp = Math.min(state.maxBarricadeHp, state.barricadeHp + barricadeRepairs);

  const garageRepairs = countSuccesses(state.lastRoll.garage, 5);
  state.carFixSteps = Math.min(10, state.carFixSteps + garageRepairs);

  logEvent(
    `Roll results — Lawn [${state.lastRoll.lawn.join(", ") || "-"}] | Barricade [${state.lastRoll.barricade.join(
      ", "
    ) || "-"}] | Garage [${state.lastRoll.garage.join(", ") || "-"}]`
  );
  logEvent(`Actions — Kills: ${killed}, Barricade +${barricadeRepairs}, Car +${garageRepairs * 10}%`);

  maybeEndGame();
  if (!state.won && !state.lost) {
    state.phase = "Phase 4: Zombie Attack";
  }

  updateUi();
}

function runAttackPhase() {
  if (state.won || state.lost) {
    return;
  }

  if (!state.phase.startsWith("Phase 4")) {
    logEvent("Zombie attack only runs in Phase 4.");
    updateUi();
    return;
  }

  const damage = state.lawnZombies;
  state.barricadeHp -= damage;
  logEvent(`Zombie attack dealt ${damage} damage to barricade.`);

  maybeEndGame();
  if (state.won || state.lost) {
    updateUi();
    return;
  }

  if (state.zombiesKilled >= 10) {
    state.phase = "Phase 5: Reward";
    logEvent("Reward unlocked: choose one reward.");
  } else {
    startNextRound();
  }

  updateUi();
}

function applyReward(reward) {
  if (!state.phase.startsWith("Phase 5") || state.won || state.lost) {
    return;
  }

  if (reward === "A") {
    state.lawnZombies = 0;
    logEvent("Reward A: all zombies destroyed.");
  }

  if (reward === "B") {
    state.carFixSteps = Math.min(10, state.carFixSteps + 1);
    logEvent("Reward B: car fixed by +10%.");
  }

  if (reward === "C") {
    state.skipNextSpawn = true;
    logEvent("Reward C: zombie spawn will be skipped next round.");
  }

  if (reward === "D") {
    state.barricadeHp = Math.min(state.maxBarricadeHp, state.barricadeHp + 3);
    logEvent("Reward D: barricade repaired by +3 HP.");
  }

  state.zombiesKilled = 0;
  maybeEndGame();

  if (!state.won && !state.lost) {
    startNextRound();
  }

  updateUi();
}

function phaseColor() {
  if (state.won) {
    return "#1f7a39";
  }
  if (state.lost) {
    return "#8b2c2c";
  }
  return "#2b3c55";
}

function drawPanelBackground(x, y, width, height, title) {
  ctx.fillStyle = "#202734";
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = "#3f567a";
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = "#dbe6ff";
  ctx.font = "bold 18px Segoe UI";
  ctx.fillText(title, x + 12, y + 26);
}

function drawBoard() {
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#141922";
  ctx.fillRect(0, 0, width, height);

  const margin = 18;
  const gap = 16;
  const panelHeight = height - 86;
  const panelWidth = (width - margin * 2 - gap * 2) / 3;

  const lawnX = margin;
  const barricadeX = lawnX + panelWidth + gap;
  const garageX = barricadeX + panelWidth + gap;
  const panelY = 18;

  drawPanelBackground(lawnX, panelY, panelWidth, panelHeight, "Lawn");
  drawPanelBackground(barricadeX, panelY, panelWidth, panelHeight, "Barricade");
  drawPanelBackground(garageX, panelY, panelWidth, panelHeight, "Garage");

  const zombieSize = 12;
  const cols = Math.max(1, Math.floor((panelWidth - 24) / (zombieSize * 2 + 6)));
  for (let index = 0; index < state.lawnZombies; index += 1) {
    const row = Math.floor(index / cols);
    const col = index % cols;
    const x = lawnX + 18 + col * (zombieSize * 2 + 6);
    const y = panelY + 52 + row * (zombieSize * 2 + 6);
    const zombieImage = getZombieImage(index);
    const zombieFrame = getZombieFrame(index);
    const drewImage = drawAtlasFrameContain(
      zombieImage,
      atlasConfig.zombies,
      zombieFrame,
      x - zombieSize,
      y - zombieSize,
      zombieSize * 2,
      zombieSize * 2
    );
    if (!drewImage) {
      ctx.fillStyle = "#7ac76f";
      ctx.beginPath();
      ctx.arc(x, y, zombieSize, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const barricadeImage = getBarricadeImage();
  const barricadeImageDrawn = drawAtlasFrameContain(
    barricadeImage,
    atlasConfig.barricade,
    getBarricadeFrame(),
    barricadeX + 16,
    panelY + 56,
    panelWidth - 32,
    120
  );

  const hpPercent = state.barricadeHp / state.maxBarricadeHp;
  ctx.fillStyle = "#101723";
  ctx.fillRect(barricadeX + 16, panelY + 186, panelWidth - 32, 20);
  ctx.fillStyle = "#2f7dd3";
  ctx.fillRect(barricadeX + 16, panelY + 186, (panelWidth - 32) * hpPercent, 20);
  ctx.fillStyle = "#dbe6ff";
  ctx.font = "bold 16px Segoe UI";
  if (!barricadeImageDrawn) {
    ctx.fillStyle = "#8599bb";
    ctx.fillRect(barricadeX + 16, panelY + 56, panelWidth - 32, 120);
  }
  ctx.fillStyle = "#dbe6ff";
  ctx.fillText(`HP: ${state.barricadeHp}/${state.maxBarricadeHp}`, barricadeX + 16, panelY + 228);

  const carImage = getCarImage();
  const carImageDrawn = drawAtlasFrameContain(carImage, atlasConfig.car, getCarFrame(), garageX + 16, panelY + 56, panelWidth - 32, 120);

  const carPercent = state.carFixSteps / 10;
  ctx.fillStyle = "#101723";
  ctx.fillRect(garageX + 16, panelY + 186, panelWidth - 32, 20);
  ctx.fillStyle = "#f0b14d";
  ctx.fillRect(garageX + 16, panelY + 186, (panelWidth - 32) * carPercent, 20);
  ctx.fillStyle = "#dbe6ff";
  ctx.font = "bold 16px Segoe UI";
  if (!carImageDrawn) {
    ctx.fillStyle = "#ad8b6a";
    ctx.fillRect(garageX + 16, panelY + 56, panelWidth - 32, 120);
  }
  ctx.fillStyle = "#dbe6ff";
  ctx.fillText(`Car Fix: ${state.carFixSteps * 10}%`, garageX + 16, panelY + 228);

  if (assets.dice[0]) {
    const lawnFrame = getDiceFrameForAssignment(state.assignedDice.lawn);
    drawAtlasFrameContain(assets.dice[0], atlasConfig.dice, lawnFrame, lawnX + 16, panelY + panelHeight - 86, 48, 48);
  }
  if (assets.dice[0]) {
    const garageFrame = getDiceFrameForAssignment(state.assignedDice.garage);
    drawAtlasFrameContain(assets.dice[0], atlasConfig.dice, garageFrame, garageX + panelWidth - 64, panelY + panelHeight - 86, 48, 48);
  }

  ctx.fillStyle = "#c6d2eb";
  ctx.font = "14px Segoe UI";
  ctx.fillText(`Dice Lawn: ${state.assignedDice.lawn}`, lawnX + 16, panelY + panelHeight - 26);
  ctx.fillText(`Dice Barricade: ${state.assignedDice.barricade}`, barricadeX + 16, panelY + panelHeight - 26);
  ctx.fillText(`Dice Garage: ${state.assignedDice.garage}`, garageX + 16, panelY + panelHeight - 26);

  ctx.fillStyle = phaseColor();
  ctx.fillRect(0, height - 52, width, 52);
  ctx.fillStyle = "#f4f7ff";
  ctx.font = "bold 18px Segoe UI";
  const resultLabel = state.won ? "VICTORY" : state.lost ? "DEFEAT" : "IN PROGRESS";
  ctx.fillText(`Round ${state.round} · ${state.phase} · ${resultLabel}`, 16, height - 20);
}

function updateLogUi() {
  logList.innerHTML = "";
  state.logs.forEach((entry) => {
    const item = document.createElement("li");
    item.textContent = entry;
    logList.append(item);
  });
}

function updateUi() {
  syncDiceFromInputs();
  const diceTotal = totalAssignedDice();

  statBarricade.textContent = `${state.barricadeHp} / ${state.maxBarricadeHp}`;
  statCar.textContent = `${state.carFixSteps * 10}%`;
  statKills.textContent = `${state.zombiesKilled} / 10`;
  statLawn.textContent = String(state.lawnZombies);
  statRound.textContent = String(state.round);
  statPhase.textContent = state.phase;
  diceStatus.textContent = `Dice assigned: ${diceTotal} / 4`;

  meterHp.style.width = `${(state.barricadeHp / state.maxBarricadeHp) * 100}%`;
  meterCar.style.width = `${(state.carFixSteps / 10) * 100}%`;
  meterKills.style.width = `${(state.zombiesKilled / 10) * 100}%`;

  if (diceTotal === 4) {
    diceStatus.classList.add("is-valid");
    diceStatus.classList.remove("is-invalid");
  } else {
    diceStatus.classList.add("is-invalid");
    diceStatus.classList.remove("is-valid");
  }

  const canSpawn = state.phase.startsWith("Phase 1") && !state.won && !state.lost;
  const canRoll = state.phase.startsWith("Phase 2") && !state.won && !state.lost && diceTotal === 4;
  const canAttack = state.phase.startsWith("Phase 4") && !state.won && !state.lost;

  buttonSpawn.disabled = !canSpawn;
  buttonRoll.disabled = !canRoll;
  buttonAttack.disabled = !canAttack;
  rewardPanel.hidden = !state.phase.startsWith("Phase 5");

  if (mobileButtonSpawn) {
    mobileButtonSpawn.disabled = !canSpawn;
  }
  if (mobileButtonRoll) {
    mobileButtonRoll.disabled = !canRoll;
  }
  if (mobileButtonAttack) {
    mobileButtonAttack.disabled = !canAttack;
  }

  const recommended = getRecommendedAction();
  assistantTip.textContent = recommended.tip;
  buttonNext.textContent = recommended.label;
  buttonNext.disabled = !recommended.enabled;
  if (mobileButtonNext) {
    mobileButtonNext.textContent = recommended.enabled ? "Next" : "Wait";
    mobileButtonNext.disabled = !recommended.enabled;
  }

  updateLogUi();
  drawBoard();
}

[inputDiceLawn, inputDiceBarricade, inputDiceGarage].forEach((input) => {
  input.addEventListener("input", () => {
    syncDiceFromInputs();
    updateUi();
  });
});

buttonSetup.addEventListener("click", setupGame);
buttonSpawn.addEventListener("click", runSpawnPhase);
buttonRoll.addEventListener("click", runRollPhase);
buttonAttack.addEventListener("click", runAttackPhase);
buttonNext.addEventListener("click", () => {
  const recommended = getRecommendedAction();
  if (recommended.enabled && recommended.run) {
    recommended.run();
  }
});

buttonPresetBalanced.addEventListener("click", () => {
  setDicePreset(2, 1, 1);
});

buttonPresetOffense.addEventListener("click", () => {
  setDicePreset(3, 0, 1);
});

buttonPresetDefense.addEventListener("click", () => {
  setDicePreset(1, 3, 0);
});

if (mobileButtonSetup) {
  mobileButtonSetup.addEventListener("click", setupGame);
}
if (mobileButtonSpawn) {
  mobileButtonSpawn.addEventListener("click", runSpawnPhase);
}
if (mobileButtonRoll) {
  mobileButtonRoll.addEventListener("click", runRollPhase);
}
if (mobileButtonAttack) {
  mobileButtonAttack.addEventListener("click", runAttackPhase);
}
if (mobileButtonNext) {
  mobileButtonNext.addEventListener("click", () => {
    const recommended = getRecommendedAction();
    if (recommended.enabled && recommended.run) {
      recommended.run();
    }
  });
}

rewardPanel.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    const rewardId = button.getAttribute("data-reward");
    applyReward(rewardId);
  });
});

window.addEventListener("resize", drawBoard);

window.addEventListener("keydown", (event) => {
  const activeTag = document.activeElement ? document.activeElement.tagName : "";
  if (activeTag === "INPUT" || activeTag === "TEXTAREA") {
    return;
  }

  const key = event.key.toLowerCase();
  if (key === "r") {
    setupGame();
  }
  if (key === "1") {
    runSpawnPhase();
  }
  if (key === "2") {
    runRollPhase();
  }
  if (key === "3") {
    runAttackPhase();
  }
  if (key === "n") {
    const recommended = getRecommendedAction();
    if (recommended.enabled && recommended.run) {
      recommended.run();
    }
  }
});

loadAssets();
setupGame();
