"use strict";

const canvas = document.getElementById("game-canvas");
const context = canvas.getContext("2d");

const game = {
  running: true,
  lastTime: 0,
};

function update(deltaTime) {
  // Game logic goes here.
}

function render() {
  context.clearRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "#172a3a";
  context.fillRect(0, 0, canvas.width, canvas.height);
}

function gameLoop(currentTime) {
  if (!game.running) {
    return;
  }

  const deltaTime = (currentTime - game.lastTime) / 1000 || 0;
  game.lastTime = currentTime;

  update(deltaTime);
  render();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
