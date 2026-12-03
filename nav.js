/* =============================================================
   Main menu: slide-down options + phone menu button
   (No need to edit this file. Menu text lives in index.html.)
   ============================================================= */
(function () {
  const nav = document.getElementById('mainNav');
  const burger = document.getElementById('navBurger');
  if (!nav) return;

  const items = Array.from(nav.querySelectorAll('.nav-item'));

  function closeAll(except) {
    items.forEach(function (item) {
      if (item === except) return;
      item.classList.remove('open');
      item.querySelector('.nav-toggle').setAttribute('aria-expanded', 'false');
    });
  }

  function setPhoneMenu(open) {
    nav.classList.toggle('is-open', open);
    if (burger) burger.setAttribute('aria-expanded', String(open));
    if (!open) closeAll();
  }

  // Click a menu name to open or close its options
  items.forEach(function (item) {
    const toggle = item.querySelector('.nav-toggle');
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      const willOpen = !item.classList.contains('open');
      closeAll(item);
      item.classList.toggle('open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Phone menu button
  if (burger) {
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      setPhoneMenu(!nav.classList.contains('is-open'));
    });
  }

  // Picking an option closes the menu. Pricing options also pick that plan.
  nav.querySelectorAll('.drop-link, .nav-cta').forEach(function (link) {
    link.addEventListener('click', function () {
      const planNumber = link.dataset.plan;
      if (planNumber) {
        const card = document.querySelector('#planList .plan-card:nth-child(' + planNumber + ')');
        if (card) card.click();
      }
      setPhoneMenu(false);
      link.blur();
    });
  });

  // Click anywhere else or press Escape to close
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) setPhoneMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setPhoneMenu(false);
  });
})();
