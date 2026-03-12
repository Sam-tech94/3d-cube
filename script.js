const cube = document.getElementById("cube");

let rotationX = -20;
let rotationY = 30;

let isDragging = false;
let startX;
let startY;

cube.addEventListener("pointerdown", (e) => {
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  cube.style.cursor = "grabbing";
});

window.addEventListener("pointerup", () => {
  isDragging = false;
  cube.style.cursor = "grab";
});

window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;

  const dx = e.clientX - startX;
  const dy = e.clientY - startY;

  rotationY += dx * 0.5;
  rotationX -= dy * 0.5;

  cube.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;

  startX = e.clientX;
  startY = e.clientY;
});
