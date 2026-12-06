/* =============================================================
   AVA Details Pop-up (shared by services, plans, reasons, courses)
   -------------------------------------------------------------
   EASY EDITS: the text for each pop-up is in DETAILS below.
   Course pop-ups are in courses.js.
   Any element with data-detail="<id>" opens that pop-up.

   Each entry can have:
     icon, title, tagline     -> the dark header
     facts                    -> small chips under the header
     overview                 -> intro paragraph
     listTitle, list          -> the checkmark list
     forTitle, forText        -> the last paragraph
     priceLabel, price        -> top of the right-hand box
     cta, formLabel           -> main button text, and what it fills in
                                 on the consultation form
   ============================================================= */

const DETAIL_EMAIL = 'americanvaassist@gmail.com';

window.AVA_DETAILS = window.AVA_DETAILS || {};

const SERVICE_DEFAULTS = {
  priceLabel: 'Included in',
  price: 'Every AVA plan',
  cta: 'Book a free consultation',
  listTitle: 'What your assistant handles',
  forTitle: 'Why it matters'
};

const DETAILS = {
  /* ---------- Services ---------- */
  'service-intake': {
    icon: '🧾', title: 'Patient intake & demographics', tagline: 'Every new patient set up correctly from day one.',
    facts: ['Daily support', 'Works in your EHR', 'HIPAA-focused'],
    overview: 'Your assistant collects and enters patient information so your front desk can focus on the people in front of them.',
    list: ['New patient forms and registration', 'Demographics and contact details', 'Insurance card details entered and checked', 'Missing information followed up before the visit'],
    forText: 'Clean intake data means fewer claim rejections and a smoother check-in.'
  },
  'service-eligibility': {
    icon: '🛡️', title: 'Eligibility verification', tagline: 'Know a patient’s coverage before they arrive.',
    facts: ['Before every visit', 'Medicare, Medicaid, commercial', 'Notes in the chart'],
    overview: 'We check insurance coverage ahead of appointments and flag anything your team needs to know.',
    list: ['Active coverage checks', 'Copays, deductibles and benefits noted', 'Inactive or changed plans flagged', 'Follow-up with patients when coverage changes'],
    forText: 'Fewer surprises at check-in and fewer denied claims later.'
  },
  'service-referrals': {
    icon: '🔄', title: 'Referral management', tagline: 'Incoming and outgoing referrals, tracked to the finish.',
    facts: ['In and out', 'Status tracking', 'Patient updates'],
    overview: 'We coordinate referrals with specialists and other offices so nothing falls through the cracks.',
    list: ['Sending referrals with the right records', 'Tracking incoming referrals and scheduling them', 'Following up on pending referrals', 'Keeping patients updated'],
    forText: 'Patients get care faster, and your staff stops chasing paperwork.'
  },
  'service-scheduling': {
    icon: '📅', title: 'Scheduling & confirmations', tagline: 'A full, organized calendar.',
    facts: ['Bookings', 'Reminders', 'Reschedules'],
    overview: 'We manage appointments, reminders and changes so your schedule stays full and on time.',
    list: ['Booking and rescheduling appointments', 'Reminder calls and messages', 'Filling cancellations from waitlists', 'Answering scheduling questions'],
    forText: 'Fewer no-shows and less time on the phone for your team.'
  },
  'service-calls': {
    icon: '☎️', title: 'Inbound & outbound calls', tagline: 'Every patient call answered and followed up.',
    facts: ['Inbound', 'Outbound', 'Message routing'],
    overview: 'Your assistant handles patient calls professionally, using your scripts and processes.',
    list: ['Answering patient questions', 'Taking and routing messages', 'Returning calls and follow-ups', 'Call notes logged for your team'],
    forText: 'Patients feel heard, and your in-office staff can focus on care.'
  },
  'service-comms': {
    icon: '📠', title: 'Fax, SMS & email management', tagline: 'An inbox that never piles up.',
    facts: ['Fax', 'SMS', 'Email'],
    overview: 'We sort, file and respond to practice communications so important items reach the right person.',
    list: ['Incoming faxes sorted and filed', 'Patient texts and emails answered', 'Records requests handled', 'Urgent items flagged right away'],
    forText: 'Nothing important gets lost, and your team starts each day with a clear inbox.'
  },
  'service-coordination': {
    icon: '🤝', title: 'Patient-provider coordination', tagline: 'Keep communication moving both ways.',
    facts: ['Messages', 'Follow-ups', 'Care team support'],
    overview: 'We help pass information between patients and providers clearly and on time.',
    list: ['Relaying provider instructions to patients', 'Collecting patient updates for providers', 'Prescription and lab follow-up messages', 'Coordinating with outside offices'],
    forText: 'Better communication means better patient experience.'
  },
  'service-emr': {
    icon: '🗂️', title: 'EMR/EHR documentation support', tagline: 'Organized, up-to-date records.',
    facts: ['Data entry', 'Record updates', 'Your EHR'],
    overview: 'We help keep your electronic records complete and organized.',
    list: ['Entering and updating chart information', 'Uploading and indexing documents', 'Keeping records consistent', 'Admin documentation tasks'],
    forText: 'Accurate records save time and support billing and care.'
  },
  'service-notes': {
    icon: '📄', title: 'Medical notes review support', tagline: 'A second set of eyes on documentation.',
    facts: ['Documentation review', 'Medicare LCD reference', 'Feedback to your team'],
    overview: 'We review documentation for completeness with reference to applicable Medicare LCD guidelines.',
    list: ['Checking notes for missing elements', 'Flagging items for provider review', 'Reference to applicable LCD guidelines', 'Simple summaries for your team'],
    forText: 'Helps your documentation stay complete and consistent.'
  },

  /* ---------- Plans ---------- */
  'plan-half': {
    icon: '🕗', title: 'Half-Shift Plan', tagline: '4 hours a day of dedicated support.',
    facts: ['4 hours per day', 'Dedicated assistant', 'Monthly plan'],
    overview: 'For small clinics and practices with a lighter administrative workload.',
    listTitle: 'Included in this plan',
    list: ['Dedicated healthcare virtual assistant', 'Patient intake, scheduling and calls', 'Eligibility verification and referrals', 'Fax, SMS and email management', 'Ongoing performance monitoring'],
    forTitle: 'Good fit for', forText: 'Solo providers and small clinics that need steady help for part of the day.',
    priceLabel: 'Plan price', price: '$650 / month', cta: 'Discuss this plan', formLabel: 'Half-Shift Plan ($650/mo)'
  },
  'plan-off': {
    icon: '🌙', title: 'Off-Time Coverage', tagline: 'Support outside your regular practice hours.',
    facts: ['Evenings and off hours', 'Dedicated assistant', 'Monthly plan'],
    overview: 'For practices that need virtual assistant support beyond their regular working hours.',
    listTitle: 'Included in this plan',
    list: ['Calls and messages answered after hours', 'Next-day schedule confirmed', 'Inbox and fax kept clear overnight', 'Urgent items flagged for the morning'],
    forTitle: 'Good fit for', forText: 'Practices that want patients helped even when the office is closed.',
    priceLabel: 'Plan price', price: '$500 / month', cta: 'Discuss this plan', formLabel: 'Off-Time Coverage ($500/mo)'
  },
  'plan-full': {
    icon: '⭐', title: 'Full-Time Plan', tagline: '8 hours a day: our most complete coverage.',
    facts: ['8 hours per day', 'Dedicated assistant', 'Most coverage'],
    overview: 'For busy practices that need consistent, day-to-day support.',
    listTitle: 'Included in this plan',
    list: ['A full-day dedicated assistant', 'All core services included', 'Works inside your systems and processes', 'Ongoing performance monitoring', 'Optional add-ons like weekend coverage'],
    forTitle: 'Good fit for', forText: 'Busy clinics and multi-provider practices.',
    priceLabel: 'Plan price', price: '$1,200 / month', cta: 'Discuss this plan', formLabel: 'Full-Time Plan ($1,200/mo)'
  },

  'plan-extra': {
    icon: '➕', title: 'Extra Hours Coverage', tagline: 'An add-on for evenings, weekends and busy days.',
    facts: ['Add-on to any plan', 'Backup assistant', 'Monthly report'],
    overview: 'More support when you need it most, on top of the plan you already have.',
    listTitle: '5 extra benefits',
    list: ['Evening and weekend coverage for calls, scheduling and messages', 'Overflow help on your busiest days', 'A backup assistant when your regular VA is away', 'A monthly report of everything done in your extra hours', 'HIPAA-trained staff with a signed BAA'],
    forTitle: 'Good fit for', forText: 'Practices with after-hours calls, weekend patients or busy seasons.',
    priceLabel: 'Add-on price', price: '$600 / month', cta: 'Add to my plan', formLabel: 'Extra Hours Add-on ($600/mo)'
  },

  /* ---------- Why AVA ---------- */
  'why-time': {
    icon: '⏱️', title: 'Save valuable time', tagline: 'Hand off the repeatable work.',
    overview: 'Your team spends hours each day on calls, forms and follow-ups. We take those tasks off their plate.',
    listTitle: 'What changes', list: ['Less time on hold and on paperwork', 'Staff focus on patients in the office', 'Providers finish the day on time'],
    forTitle: 'The result', forText: 'More hours back every week for care.'
  },
  'why-patients': {
    icon: '💙', title: 'Support patient satisfaction', tagline: 'Timely, organized communication.',
    overview: 'Patients notice when calls are answered and questions are followed up quickly.',
    listTitle: 'What changes', list: ['Faster replies to calls and messages', 'Clear reminders and updates', 'Fewer surprises about coverage'],
    forTitle: 'The result', forText: 'Happier patients who come back and recommend you.'
  },
  'why-efficiency': {
    icon: '📈', title: 'Improve efficiency', tagline: 'Routine workflows that keep moving.',
    overview: 'A dedicated assistant follows your processes the same way every day.',
    listTitle: 'What changes', list: ['Consistent intake and scheduling', 'Referrals and records tracked', 'Ongoing performance monitoring'],
    forTitle: 'The result', forText: 'A smoother practice day with fewer dropped tasks.'
  },
  'why-flexible': {
    icon: '🌱', title: 'Scale with flexibility', tagline: 'Coverage that fits your practice.',
    overview: 'Start with the hours you need and change as your practice grows.',
    listTitle: 'What changes', list: ['Half-shift, full-time or off-hours plans', 'Add-ons like weekend coverage', 'No in-house hiring and training costs'],
    forTitle: 'The result', forText: 'The right amount of help, without overpaying.'
  }
};

Object.keys(DETAILS).forEach(function (id) {
  const base = id.indexOf('service-') === 0 ? SERVICE_DEFAULTS : {};
  window.AVA_DETAILS[id] = Object.assign({}, base, DETAILS[id]);
});


/* =============================================================
   How it works (no need to edit below this line)
   ============================================================= */
(function () {
  const modal = document.getElementById('detailModal');
  if (!modal) return;
  const q = (sel) => modal.querySelector(sel);
  let lastFocus = null;
  let current = null;

  function openDetail(id) {
    const d = window.AVA_DETAILS[id];
    if (!d) return;
    current = d;
    lastFocus = document.activeElement;

    q('.cm-icon').textContent = d.icon || '';
    q('.cm-title').textContent = d.title;
    q('.cm-tagline').textContent = d.tagline || '';
    q('.cm-facts').innerHTML = (d.facts || []).map(function (f) { return '<span>' + f + '</span>'; }).join('');
    q('.cm-overview').textContent = d.overview || '';
    q('.cm-list-title').textContent = d.listTitle || 'What you’ll get';
    q('.cm-learn').innerHTML = (d.list || []).map(function (t) { return '<li>' + t + '</li>'; }).join('');
    q('.cm-for-title').textContent = d.forTitle || 'Who it’s for';
    q('.cm-for').textContent = d.forText || '';
    q('.cm-price-label').textContent = d.priceLabel || 'Get started';
    q('.cm-price').textContent = d.price || 'Talk to our team';
    q('.cm-cta').textContent = d.cta || 'Book a free consultation';
    q('.cm-mail').href = 'mailto:' + DETAIL_EMAIL + '?subject=' + encodeURIComponent('Enquiry: ' + d.title);
    q('.cm-email-text').textContent = DETAIL_EMAIL;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    q('.cm-panel').scrollTop = 0;
    q('.cm-close').focus();
  }

  function closeDetail() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus) lastFocus.focus();
  }

  // Anything with data-detail opens its pop-up (click or Enter key)
  document.addEventListener('click', function (e) {
    const opener = e.target.closest('[data-detail]');
    if (!opener) return;
    e.preventDefault();
    openDetail(opener.dataset.detail);
  });
  document.addEventListener('keydown', function (e) {
    const opener = e.target.closest && e.target.closest('[data-detail]');
    if (opener && (e.key === 'Enter' || e.key === ' ') && opener.tagName !== 'BUTTON' && opener.tagName !== 'A') {
      e.preventDefault();
      openDetail(opener.dataset.detail);
    }
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeDetail();
  });

  modal.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', closeDetail);
  });

  // Main button: fill the consultation form and jump to it
  q('.cm-cta').addEventListener('click', function () {
    if (current && typeof selectPlan === 'function') selectPlan(current.formLabel || current.title);
    closeDetail();
    const contact = document.getElementById('contact');
    if (contact) contact.scrollIntoView({ behavior: 'smooth' });
  });

  // Quick enquiry form: opens the visitor's email app with everything filled in
  q('.cm-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const form = e.target;
    const title = current ? current.title : 'AVA';
    const body = 'About: ' + title + '\nName: ' + form.elements.name.value.trim() +
      '\nEmail: ' + form.elements.email.value.trim() + '\n\n' + form.elements.message.value.trim();
    window.location.href = 'mailto:' + DETAIL_EMAIL +
      '?subject=' + encodeURIComponent('Enquiry: ' + title) + '&body=' + encodeURIComponent(body);
  });
})();
