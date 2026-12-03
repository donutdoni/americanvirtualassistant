const SUPABASE_URL = 'https://trqcvqvovhihlurumdes.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_TvTaESl2cPPpbc8JrtxgdQ_rwYtlqih';
const NOTIFY_EMAIL = 'americanvaassist@gmail.com';

function selectPlan(planName) {
  const planInput = document.getElementById('planInterest');
  if (planInput) {
    planInput.value = planName;
  }
}

const form = document.getElementById('consultationForm');
const submitBtn = form.querySelector('button[type="submit"]');

let statusBox = document.getElementById('formStatus');
if (!statusBox) {
  statusBox = document.createElement('p');
  statusBox.id = 'formStatus';
  statusBox.style.fontSize = '14px';
  statusBox.style.fontWeight = '600';
  statusBox.style.marginTop = '8px';
  form.appendChild(statusBox);
}

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const payload = {
    name: document.getElementById('fullName').value.trim(),
    practice: document.getElementById('practiceName').value.trim(),
    email: document.getElementById('emailAddress').value.trim(),
    plan: document.getElementById('planInterest').value.trim(),
    details: document.getElementById('messageDetails').value.trim()
  };

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  statusBox.textContent = '';
  statusBox.style.color = '#113544';

  try {
    const emailPromise = fetch(`https://formsubmit.co/ajax/${NOTIFY_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: `New Consultation Request - ${payload.practice || payload.name}`,
        _replyto: payload.email,
        'Visitor Name': payload.name,
        'Practice / Clinic': payload.practice || 'Not provided',
        'Visitor Email': payload.email,
        'Plan / Support Area': payload.plan || 'Not specified',
        'Message / Needs': payload.details
      })
    });

    const supabasePromise = fetch(`${SUPABASE_URL}/rest/v1/consultations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });

    const [emailRes, dbRes] = await Promise.allSettled([emailPromise, supabasePromise]);
    const emailOk = emailRes.status === 'fulfilled' && emailRes.value.ok;
    const dbOk = dbRes.status === 'fulfilled' && dbRes.value.ok;

    if (emailOk || dbOk) {
      statusBox.style.color = '#0f766e';
      statusBox.textContent = 'Consultation request received! We will reach out shortly.';
      form.reset();
    } else {
      statusBox.style.color = '#b91c1c';
      statusBox.textContent = 'Could not send request. Please email americanvaassist@gmail.com directly.';
    }
  } catch (error) {
    statusBox.style.color = '#b91c1c';
    statusBox.textContent = 'Network error. Please check your connection or email americanvaassist@gmail.com.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Send consultation request &rarr;';
  }
});

// Hero dashboard: count the numbers up when the page loads
(function () {
  const numbers = document.querySelectorAll('.hd-board [data-count]');
  if (!numbers.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  numbers.forEach(function (el) {
    const target = parseInt(el.dataset.count, 10);
    const start = performance.now() + 400;
    function tick(now) {
      const t = Math.max(0, Math.min((now - start) / 1200, 1));
      el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
})();
