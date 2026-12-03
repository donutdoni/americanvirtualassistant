/* =============================================================
   AVA Pricing + Savings Calculator
   -------------------------------------------------------------
   EASY EDITS:
   - Plan prices, names and hours: edit the plan cards in index.html
     (search for "Pricing + Savings Calculator Section").
   - In-house wage and small print: change the numbers in SETTINGS below.
   You do not need to touch anything under "How it works".
   ============================================================= */

const SETTINGS = {
  // What an in-house hire costs per hour (wage + benefits), used for the comparison
  inHouseHourlyCost: 22,

  // Working days in a month, used to estimate the in-house cost
  workDaysPerMonth: 22,

  // Small print under the calculator ({wage} and {days} fill in automatically)
  note: 'In-house estimate uses ${wage}/hr and {days} working days a month. Your real costs may differ.'
};


/* =============================================================
   How it works (no need to edit below this line)
   ============================================================= */
(function () {
  const el = (id) => document.getElementById(id);
  const planList = el('planList');
  if (!planList) return; // section not on this page

  const cards = Array.from(planList.querySelectorAll('.plan-card'));
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  let current = planList.querySelector('.plan-card.is-active') || cards[0];
  let shownSavings = 0;

  // Read a plan's details from its card in index.html
  function planInfo(card) {
    return {
      name: card.querySelector('h3').textContent.trim(),
      price: Number(card.dataset.price),
      hours: Number(card.dataset.hours),
      formLabel: card.dataset.formLabel
    };
  }

  // Fill the contact form's "plan" box (selectPlan lives in script.js)
  function fillForm(card) {
    if (typeof selectPlan === 'function') selectPlan(planInfo(card).formLabel);
  }

  // Clicking a plan card selects it; its "Discuss" link also fills the form
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      cards.forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
      current = card;
      update();
    });
    card.querySelector('.plan-link').addEventListener('click', () => fillForm(card));
  });

  el('savingsCta').addEventListener('click', () => fillForm(current));

  el('savingsNote').textContent = SETTINGS.note
    .replace('{wage}', SETTINGS.inHouseHourlyCost)
    .replace('{days}', SETTINGS.workDaysPerMonth);

  function update() {
    const plan = planInfo(current);
    const hourly = SETTINGS.inHouseHourlyCost;
    const inHouse = hourly * plan.hours * SETTINGS.workDaysPerMonth;
    const biggest = Math.max(inHouse, plan.price);
    const savings = Math.max(0, inHouse - plan.price);

    el('savingsPlanName').textContent = plan.name;
    el('savingsInHouseBar').style.width = (inHouse / biggest) * 100 + '%';
    el('savingsAvaBar').style.width = (plan.price / biggest) * 100 + '%';
    el('savingsInHouseCost').textContent = money(inHouse);
    el('savingsAvaCost').textContent = money(plan.price);
    el('savingsYearly').textContent = money(savings * 12);
    countTo(savings);
  }

  // Smoothly counts the big savings number up or down
  function countTo(target) {
    const from = shownSavings;
    const start = performance.now();
    shownSavings = target;
    function step(now) {
      const t = Math.min((now - start) / 500, 1);
      el('savingsMonthly').textContent = money(from + (target - from) * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  update();
})();
