/* ════════════════════════════════════════════════
   AQUA POINT RESTORATION PROS — JavaScript
   Paste this entire file into the JS panel on CodePen.
   ════════════════════════════════════════════════ */


/* ════════════════════════════════════════════════
   NOTE: Make sure you have removed the <script>
   block from the bottom of the HTML panel before
   using this JS panel — otherwise variables clash.
   ════════════════════════════════════════════════ */

/* ── CUSTOM CURSOR ──────────────────────────────────────── */
{
  const curDot  = document.getElementById('cur');
  const curRing = document.getElementById('cur-r');

  document.addEventListener('mousemove', e => {
    curDot.style.left  = e.clientX + 'px';
    curDot.style.top   = e.clientY + 'px';
    curRing.style.left = e.clientX + 'px';
    curRing.style.top  = e.clientY + 'px';
  });
}


/* ── NAV — pin on scroll ────────────────────────────────── */
{
  const navbar = document.getElementById('nav');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('p', window.scrollY > 40);
  });
}


/* ── HAMBURGER — mobile menu toggle ────────────────────── */
{
  const hamburger = document.getElementById('ham');
  const navList   = document.getElementById('nl');

  hamburger.addEventListener('click', () => {
    navList.classList.toggle('o');
  });

  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navList.classList.remove('o'));
  });
}


/* ── SCROLL REVEAL ──────────────────────────────────────── */
{
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('v'), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .revl').forEach(el => {
    revealObserver.observe(el);
  });
}


/* ── CONTACT FORM — submit handler ─────────────────────── */
function sendForm() {
  const firstName = document.getElementById('fn').value.trim();
  const phone     = document.getElementById('ph').value.trim();
  const service   = document.getElementById('sv').value;

  if (!firstName || !phone || !service) {
    alert('Please fill in your name, phone number, and the service you need.');
    return;
  }

  document.getElementById('cForm').style.display = 'none';
  document.getElementById('fDone').style.display = 'block';
}


/* ── SMOOTH SCROLL — anchor links ───────────────────────── */
{
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
