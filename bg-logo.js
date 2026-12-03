/* =============================================================
   Floating background logo
   -------------------------------------------------------------
   EASY EDITS: each line in STOPS says where the logo sits while
   that section is on screen.
     x, y     -> position on the screen (vw = % of width, vh = % of height)
     size     -> 1 is normal size, 0.6 is smaller, 1.3 is bigger
     turn     -> tilt in degrees (negative tilts left)
     fade     -> how visible it is (0 = hidden, 0.15 = soft, 1 = solid)
   ============================================================= */

const STOPS = [
  { section: '.hero',      x: '-12vw', y: '55vh', size: 1.1,  turn: -14, fade: 0.10 },
  { section: '#about',     x: '74vw',  y: '8vh',  size: 0.8,  turn: 12,  fade: 0.12 },
  { section: '#services',  x: '-6vw',  y: '40vh', size: 1.25, turn: -6,  fade: 0.07 },
  { section: '#pricing',   x: '80vw',  y: '6vh',  size: 0.7,  turn: 16,  fade: 0.16 },
  { section: '#included',  x: '2vw',   y: '14vh', size: 0.7,  turn: -10, fade: 0.10 },
  { section: '#courses',   x: '-14vw', y: '72vh', size: 0.8,  turn: -8,  fade: 0.07 },
  { section: '#why-ava',   x: '82vw',  y: '58vh', size: 0.85, turn: 8,   fade: 0.14 },
  { section: '#contact',   x: '40vw',  y: '58vh', size: 0.75, turn: 0,   fade: 0.10 }
];


/* =============================================================
   How it works (no need to edit below this line)
   ============================================================= */
(function () {
  const logo = document.getElementById('bgLogo');
  if (!logo || !('IntersectionObserver' in window)) return;

  function moveTo(stop) {
    logo.style.setProperty('--x', stop.x);
    logo.style.setProperty('--y', stop.y);
    logo.style.setProperty('--size', stop.size);
    logo.style.setProperty('--turn', stop.turn + 'deg');
    logo.style.setProperty('--fade', stop.fade);
  }

  const pairs = STOPS
    .map(function (stop) { return { stop: stop, el: document.querySelector(stop.section) }; })
    .filter(function (p) { return p.el; });

  // The section crossing the middle of the screen decides where the logo goes
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const match = pairs.find(function (p) { return p.el === entry.target; });
      if (match) moveTo(match.stop);
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  pairs.forEach(function (p) { observer.observe(p.el); });
  if (pairs.length) moveTo(pairs[0].stop);
})();
