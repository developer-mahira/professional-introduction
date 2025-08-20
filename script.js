// Rotating role phrases (no canvas, just tiny JS)
const roles = Array.from(document.querySelectorAll('.role'));
let i = 0;

function cycle() {
  const current = roles[i % roles.length];
  const next = roles[(i + 1) % roles.length];

  // swap visibility
  current.classList.remove('is-visible');
  next.classList.add('is-visible');
  i++;

  // pace like a title card; adjust 2100ms if you want faster
  setTimeout(cycle, 2100);
}

// Start once DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  // ensure first is visible
  if (roles.length) roles[0].classList.add('is-visible');
  setTimeout(cycle, 2100);
});


