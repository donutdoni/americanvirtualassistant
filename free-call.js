/* =============================================================
   "Book a free call" form in the hero
   Sends each request to the email below, so you get notified.
   ============================================================= */
const FREE_CALL_EMAIL = 'americanvaassist@gmail.com';

(function () {
  const form = document.getElementById('freeCallForm');
  if (!form) return;
  const status = document.getElementById('freeCallStatus');
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const contact = form.elements.phone.value.trim();
    const time = form.elements.time.value;
    const pack = form.elements.package.value;

    button.disabled = true;
    button.textContent = 'Sending...';
    status.textContent = '';
    status.className = 'call-status';

    try {
      const res = await fetch('https://formsubmit.co/ajax/' + FREE_CALL_EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'New free call request - ' + name,
          'Name': name,
          'Phone or email': contact,
          'Package': pack,
          'Best time to call': time
        })
      });
      if (!res.ok) throw new Error('failed');
      status.textContent = 'Thanks, ' + name + '! We’ll call you soon.';
      status.classList.add('ok');
      form.reset();
    } catch (err) {
      status.textContent = 'Could not send. Please email ' + FREE_CALL_EMAIL + '.';
      status.classList.add('err');
    } finally {
      button.disabled = false;
      button.textContent = 'Book my call';
    }
  });
})();

/* "Add to my plan" button on the Extra Hours add-on: fills the contact form */
(function () {
  const btn = document.getElementById('addonCta');
  if (!btn) return;
  btn.addEventListener('click', function () {
    if (typeof selectPlan === 'function') selectPlan('Extra Hours Add-on ($600/mo)');
  });
})();
