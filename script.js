const API_BASE_URL = '';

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
    const response = await fetch(`${API_BASE_URL}/api/consultation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (response.ok && data.success) {
      statusBox.style.color = '#0f766e';
      statusBox.textContent = data.message;
      form.reset();
    } else {
      statusBox.style.color = '#b91c1c';
      statusBox.textContent = data.message || 'Something went wrong. Please try again.';
    }
  } catch (error) {
    statusBox.style.color = '#b91c1c';
    statusBox.textContent = 'Could not reach the server. Please check your connection or email americanvaassist@gmail.com directly.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Send consultation request &rarr;';
  }
});
