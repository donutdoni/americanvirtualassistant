/* =============================================================
   AVA Pricing + Savings Calculator
   -------------------------------------------------------------
   EASY EDITS:
   - Plan prices, names and hours: edit the plan cards in index.html
     (search for "Pricing + Savings Calculator Section").
   - Slider and small print: change the numbers in SETTINGS below.
   You do not need to touch anything under "How it works".
   ============================================================= */

const SETTINGS = {
  // In-house wage slider (dollars per hour, including benefits)
  wageMin: 15,
  wageMax: 40,
  wageStart: 22,

  // Working days in a month, used to estimate the in-house cost
  workDaysPerMonth: 22,

  // Small print under the calculator
  note: 'In-house estimate uses 22 working days a month. Your real costs may differ.'
};


/* =============================================================
   How it works (no need to edit below this line)
   ============================================================= */
(function () {
  const el = (id) => document.getElementById(id);
  const planList = el('planList');
  if (!planList) return; // section not on this page

  const cards = Array.from(planList.querySelectorAll('.plan-card'));
  const wage = el('savingsWage');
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

  wage.min = SETTINGS.wageMin;
  wage.max = SETTINGS.wageMax;
  wage.value = SETTINGS.wageStart;
  wage.addEventListener('input', update);
  el('savingsNote').textContent = SETTINGS.note;

  function update() {
    const plan = planInfo(current);
    const hourly = Number(wage.value);
    const inHouse = hourly * plan.hours * SETTINGS.workDaysPerMonth;
    const biggest = Math.max(inHouse, plan.price);
    const savings = Math.max(0, inHouse - plan.price);

    el('savingsPlanName').textContent = plan.name;
    el('savingsWageValue').textContent = money(hourly) + '/hr';
    wage.style.setProperty('--fill', ((hourly - SETTINGS.wageMin) / (SETTINGS.wageMax - SETTINGS.wageMin)) * 100 + '%');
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
