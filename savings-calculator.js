/* =============================================================
   AVA Savings Calculator
   -------------------------------------------------------------
   EASY EDITS: change the numbers in SETTINGS below.
   You do not need to touch anything under "How it works".
   ============================================================= */

const SETTINGS = {
  // Your plans. Change a name or price here and the calculator updates itself.
  //   name          -> text on the button
  //   price         -> your monthly price in dollars
  //   hoursPerDay   -> hours an in-house hire would need to cover the same work
  //   formLabel     -> what gets filled into the "plan" box of the contact form
  //   startSelected -> true for the plan that is picked when the page opens
  plans: [
    { name: 'Off-time',         price: 500,  hoursPerDay: 3, formLabel: 'Off-Time Coverage ($500/mo)' },
    { name: 'Half-shift · 4h',  price: 650,  hoursPerDay: 4, formLabel: 'Half-Shift Plan ($650/mo)' },
    { name: 'Full-time · 8h',   price: 1200, hoursPerDay: 8, formLabel: 'Full-Time Plan ($1,200/mo)', startSelected: true }
  ],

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
  const plansBox = el('savingsPlans');
  if (!plansBox) return; // calculator not on this page

  const wage = el('savingsWage');
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  let current = SETTINGS.plans.find((p) => p.startSelected) || SETTINGS.plans[0];
  let shownSavings = 0;

  // Build the plan buttons from SETTINGS
  SETTINGS.plans.forEach((plan) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = plan.name;
    btn.className = plan === current ? 'is-active' : '';
    btn.addEventListener('click', () => {
      current = plan;
      plansBox.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      update();
    });
    plansBox.appendChild(btn);
  });

  wage.min = SETTINGS.wageMin;
  wage.max = SETTINGS.wageMax;
  wage.value = SETTINGS.wageStart;
  wage.addEventListener('input', update);
  el('savingsNote').textContent = SETTINGS.note;

  // "Save up to X%" badge, using the plan with the biggest saving at the starting wage
  const bestPercent = Math.max(...SETTINGS.plans.map((p) => {
    const inHouse = SETTINGS.wageStart * p.hoursPerDay * SETTINGS.workDaysPerMonth;
    return inHouse > 0 ? (1 - p.price / inHouse) * 100 : 0;
  }));
  el('savingsBadge').textContent = bestPercent > 0 ? 'Save up to ' + Math.round(bestPercent) + '%' : 'Flexible plans';

  // The contact button fills in the chosen plan on the form
  el('savingsCta').addEventListener('click', () => {
    if (typeof selectPlan === 'function') selectPlan(current.formLabel);
  });

  function update() {
    const hourly = Number(wage.value);
    const inHouse = hourly * current.hoursPerDay * SETTINGS.workDaysPerMonth;
    const ava = current.price;
    const biggest = Math.max(inHouse, ava);
    const savings = Math.max(0, inHouse - ava);

    el('savingsWageValue').textContent = money(hourly) + '/hr';
    wage.style.setProperty('--fill', ((hourly - SETTINGS.wageMin) / (SETTINGS.wageMax - SETTINGS.wageMin)) * 100 + '%');
    el('savingsInHouseBar').style.width = (inHouse / biggest) * 100 + '%';
    el('savingsAvaBar').style.width = (ava / biggest) * 100 + '%';
    el('savingsInHouseCost').textContent = money(inHouse);
    el('savingsAvaCost').textContent = money(ava);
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
