const track = document.querySelector('.track');
const thumbs = document.querySelectorAll('.thumbs button');
const total = thumbs.length;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let current = 0;
let scrollTimer;

function highlight() {
  thumbs.forEach((thumb, i) => thumb.setAttribute('aria-current', i === current));
}

function goTo(index) {
  current = (index + total) % total; // wraps around at both ends
  track.scrollTo({
    left: current * track.clientWidth,
    behavior: reduceMotion.matches ? 'auto' : 'smooth'
  });
  highlight();
}

thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => goTo(i)));


// Keep the thumbnails in sync after a finger swipe
track.addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    current = Math.round(track.scrollLeft / track.clientWidth);
    highlight();
  }, 100);
});

// Stay aligned when the phone rotates or the window resizes
window.addEventListener('resize', () => {
  track.scrollLeft = current * track.clientWidth;
});

loadedAt = new Date();
const date = loadedAt.toLocaleDateString("pt-BR", {dateStyle:"short"});
const hour = loadedAt.toLocaleTimeString("pt-BR", {timeStyle:"short"});

document.getElementById("lastUpdate").textContent = `Última atualização em: ${date} - ${hour}`;
  
highlight();
