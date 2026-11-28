const SUPABASE_URL = 'https://trqcvqvovhihlurumdes.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_TvTaESl2cPPpbc8JrtxgdQ_rwYtlqih';

function selectPlan(planName) {
  const planInput = document.getElementById('planInterest');
  if (planInput) {
    planInput.value = planName;
  }
}

const form = document.getElementById('consultationForm');
const submitBtn = form.querySelector('button[type="submit"]');

const statusBox = document.createElement('p');
statusBox.id = 'formStatus';
statusBox.style.fontSize = '14px';
statusBox.style.fontWeight = '600';
statusBox.style.marginTop = '8px';
form.appendChild(statusBox);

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
    const response = await fetch(`${SUPABASE_URL}/rest/v1/consultations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      statusBox.style.color = '#0f766e';
      statusBox.textContent = 'Consultation request received! We will reach out shortly.';
      form.reset();
    } else {
      const errData = await response.json();
      statusBox.style.color = '#b91c1c';
      statusBox.textContent = errData.message || 'Could not save request. Please try again.';
    }
  } catch (error) {
    statusBox.style.color = '#b91c1c';
    statusBox.textContent = 'Network error. Please check your connection or email americanvaassist@gmail.com.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Send consultation request &rarr;';
  }
});
