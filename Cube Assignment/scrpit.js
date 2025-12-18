const images = [
  "asset/Group 1000004111.png",
  "asset/left-2.png",
  "asset/left-3.png"
];

let current = 0;

function next() {
  current = (current + 1) % images.length;
  document.getElementById("leftImage").src = images[current];
}

function prev() {
  current = (current - 1 + images.length) % images.length;
  document.getElementById("leftImage").src = images[current];
}
