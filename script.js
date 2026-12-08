const imageClasses = ["img1", "img2", "img3", "img4", "img5"];
const container = document.getElementById("image-container");
const resetBtn = document.getElementById("reset");
const verifyBtn = document.getElementById("verify");
const heading = document.getElementById("h");
const para = document.getElementById("para");

let selectedTiles = [];
let isVerified = false;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateButtons() {
  if (!resetBtn || !verifyBtn) return;

  if (isVerified) {
    verifyBtn.style.display = "none";
    resetBtn.style.display = selectedTiles.length > 0 ? "inline-block" : "none";
    return;
  }

  resetBtn.style.display = selectedTiles.length > 0 ? "inline-block" : "none";
  verifyBtn.style.display = selectedTiles.length === 2 ? "inline-block" : "none";
}

function handleTileClick(e) {
  if (isVerified) return;

  const tile = e.currentTarget;
  if (selectedTiles.includes(tile)) return;
  if (selectedTiles.length >= 2) return;

  tile.classList.add("selected");
  selectedTiles.push(tile);
  if (para) para.textContent = "";
  updateButtons();
}

function renderTiles() {
  if (!container) return;

  const duplicateClass =
    imageClasses[Math.floor(Math.random() * imageClasses.length)];
  const sixClasses = shuffleArray([...imageClasses, duplicateClass]);

  container.innerHTML = "";
  sixClasses.forEach((cls, index) => {
    const img = document.createElement("img");
    img.className = cls;
    img.dataset.imgClass = cls;
    img.dataset.index = String(index);
    img.alt = `Tile ${index + 1}`;
    img.addEventListener("click", handleTileClick);
    container.appendChild(img);
  });
}

function resetState() {
  selectedTiles.forEach((tile) => tile.classList.remove("selected"));
  selectedTiles = [];
  isVerified = false;
  if (heading) {
    heading.textContent =
      "Please click on the identical tiles to verify that you are not a robot.";
  }
  if (para) {
    para.textContent = "";
  }
  renderTiles();
  updateButtons();
}

function verifySelection() {
  if (selectedTiles.length !== 2 || isVerified) return;

  isVerified = true;
  if (verifyBtn) {
    verifyBtn.style.display = "none";
  }

  const [first, second] = selectedTiles;
  const areIdentical = first.dataset.imgClass === second.dataset.imgClass;

  if (para) {
    para.textContent = areIdentical
      ? "You are a human. Congratulations!"
      : "We can't verify you as a human. You selected the non identical tiles.";
  }
  updateButtons();
}

if (resetBtn) {
  resetBtn.addEventListener("click", resetState);
}

if (verifyBtn) {
  verifyBtn.addEventListener("click", verifySelection);
}

renderTiles();
updateButtons();