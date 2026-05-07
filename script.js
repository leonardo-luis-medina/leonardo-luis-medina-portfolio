// Cursor
const cur = document.getElementById('cursor');
const crng = document.getElementById('cring');

let mx = 0;
let my = 0;
let rx = 0;
let ry = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX;
  my = e.clientY;

  cur.style.left = mx + 'px';
  cur.style.top = my + 'px';
});

(function animateCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;

  crng.style.left = rx + 'px';
  crng.style.top = ry + 'px';

  requestAnimationFrame(animateCursor);
})();

// Hover Effects
document
  .querySelectorAll('a,button,.ccard,.acard,.clink')
  .forEach((el) => {

    el.addEventListener('mouseenter', () => {
      cur.style.transform =
        'translate(-50%,-50%) scale(2.5)';

      crng.style.transform =
        'translate(-50%,-50%) scale(1.4)';
    });

    el.addEventListener('mouseleave', () => {
      cur.style.transform =
        'translate(-50%,-50%) scale(1)';

      crng.style.transform =
        'translate(-50%,-50%) scale(1)';
    });

  });

// Reveal Animation
const obs = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry, i) => {

      if (entry.isIntersecting) {

        setTimeout(() => {
          entry.target.classList.add('in');
        }, i * 60);

        obs.unobserve(entry.target);
      }

    });

  },
  {
    threshold: 0.08
  }
);

document
  .querySelectorAll('.rev')
  .forEach((r) => obs.observe(r));

// Skill Tabs
function showTab(name, btn) {

  document
    .querySelectorAll('.spanel')
    .forEach((p) => p.classList.remove('on'));

  document
    .querySelectorAll('.stab')
    .forEach((b) => b.classList.remove('on'));

  document
    .getElementById('tab-' + name)
    .classList.add('on');

  btn.classList.add('on');
}

// Form Button
function handleSend(btn) {

  btn.textContent = '✓ Sent!';
  btn.style.background = 'var(--green)';

  setTimeout(() => {

    btn.textContent = 'Send Message →';
    btn.style.background = 'var(--accent)';

  }, 3000);
}