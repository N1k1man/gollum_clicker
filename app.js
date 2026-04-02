let rings = document.getElementById("rings");
const gollum = document.getElementById("gollum");
let love = document.getElementById("love");

gollum.addEventListener("click", addScore);

function addScore() {
  let minusLove = Number(love.textContent);
  let plusRings = Number(rings.textContent);
  minusLove -= 5;
  plusRings += 5;
  rings.textContent = plusRings;
  love.textContent = minusLove;
  if (minusLove === 0) {
    gollum.disabled = true
  }
}
