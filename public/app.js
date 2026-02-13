const canvas = document.getElementById("game-canvas");
const toggleButton = document.getElementById("toggle-loop");
const ctx = canvas.getContext("2d");

let running = true;
let lastTime = 0;

const state = {
  tick: 0,
  viewport: { width: canvas.width, height: canvas.height, ratio: 1 },
  stars: []
};

function createStars(count) {
  const { width, height } = state.viewport;
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.6 + 0.4,
    speed: Math.random() * 12 + 6
  }));
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  const { width, height } = canvas.getBoundingClientRect();

  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  state.viewport = { width, height, ratio };
  state.stars = createStars(120);
}

function stepStars(deltaSeconds) {
  const { height, width } = state.viewport;

  state.stars.forEach((star) => {
    star.y += star.speed * deltaSeconds;
    if (star.y > height) {
      star.y = 0;
      star.x = Math.random() * width;
    }
  });
}

function drawScene() {
  const { width, height } = state.viewport;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#07111f";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#e5c48a";
  state.stars.forEach((star) => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

function loop(timestamp) {
  if (!running) {
    lastTime = timestamp;
    requestAnimationFrame(loop);
    return;
  }

  const deltaSeconds = Math.min((timestamp - lastTime) / 1000, 0.033);
  lastTime = timestamp;

  state.tick += 1;
  stepStars(deltaSeconds);
  drawScene();

  if (state.tick % 120 === 0) {
    console.log("Loop tick", state.tick);
  }

  requestAnimationFrame(loop);
}

toggleButton.addEventListener("click", () => {
  running = !running;
  toggleButton.textContent = running ? "Pause" : "Resume";
});

window.addEventListener("resize", () => {
  resizeCanvas();
});

resizeCanvas();
requestAnimationFrame(loop);
