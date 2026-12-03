/* =============================================================
   AVA Training Courses
   -------------------------------------------------------------
   EASY EDITS: everything about the courses is in COURSES below.
   - price: leave as '' to show "Contact for pricing",
            or write your price, e.g. '$299'
   - To add a course, copy one { ... } block and change the text.
   ============================================================= */

const COURSES = [
  {
    id: 'scribing',
    icon: '🩺',
    title: 'Medical Scribing',
    tagline: 'Document patient visits accurately and in real time.',
    duration: '8 weeks',
    format: 'Live online + practice',
    level: 'Beginner friendly',
    price: '',
    overview: 'Learn how to work alongside providers and capture each patient visit in the medical record, so doctors can focus on the patient instead of the screen.',
    learn: [
      'Medical terminology and basic anatomy',
      'Writing clear visit notes (history, exam, plan)',
      'Working inside EHR systems',
      'HIPAA privacy and professional conduct',
      'Remote scribing workflow and communication with providers'
    ],
    forWho: 'New learners, students heading into healthcare, and assistants who want to move into clinical documentation.'
  },
  {
    id: 'vma',
    icon: '💻',
    title: 'Virtual Medical Assistant',
    tagline: 'Run a clinic’s front office from anywhere.',
    duration: '6 weeks',
    format: 'Live online + practice',
    level: 'Beginner friendly',
    price: '',
    overview: 'Get job-ready for remote front-office work: the same tasks our own assistants handle for clinics every day.',
    learn: [
      'Patient intake and demographics entry',
      'Insurance eligibility checks',
      'Scheduling, confirmations and reminder calls',
      'Referral coordination and fax, SMS and email handling',
      'Patient communication and HIPAA basics'
    ],
    forWho: 'Anyone who wants to start a remote career supporting US medical practices.'
  },
  {
    id: 'billing',
    icon: '💳',
    title: 'Medical Billing',
    tagline: 'Get claims paid and keep the revenue cycle moving.',
    duration: '10 weeks',
    format: 'Live online + practice',
    level: 'Some experience helps',
    price: '',
    overview: 'Follow a claim from the patient’s visit all the way to payment, and learn how to fix the problems that slow practices down.',
    learn: [
      'The revenue cycle from start to finish',
      'Insurance types: Medicare, Medicaid and commercial plans',
      'Creating and submitting clean claims',
      'Payment posting, denials and appeals',
      'Accounts receivable follow-up and patient statements'
    ],
    forWho: 'Front-office staff, virtual assistants, and career changers interested in healthcare finance.'
  },
  {
    id: 'coding',
    icon: '🔢',
    title: 'Medical Coding',
    tagline: 'Turn visits into the right codes, every time.',
    duration: '12 weeks',
    format: 'Live online + practice',
    level: 'Some experience helps',
    price: '',
    overview: 'Learn to read medical documentation and assign accurate codes, a skill every practice and billing team depends on.',
    learn: [
      'ICD-10-CM diagnosis coding',
      'CPT procedure codes and HCPCS Level II',
      'Evaluation and management (E/M) levels',
      'Modifiers and coding guidelines',
      'Hands-on practice with real-style case notes'
    ],
    forWho: 'Learners who like detail and want a strong base before taking a professional coding certification exam.'
  }
];


/* =============================================================
   How it works (no need to edit below this line)
   ============================================================= */
(function () {
  const priceText = (c) => c.price ? c.price : 'Contact for pricing';

  // Register each course with the shared pop-up (details.js)
  window.AVA_DETAILS = window.AVA_DETAILS || {};
  COURSES.forEach(function (c) {
    window.AVA_DETAILS['course-' + c.id] = {
      icon: c.icon, title: c.title, tagline: c.tagline,
      facts: ['⏱ ' + c.duration, '🎥 ' + c.format, '🎯 ' + c.level],
      overview: c.overview,
      listTitle: 'What you’ll learn', list: c.learn,
      forTitle: 'Who it’s for', forText: c.forWho,
      priceLabel: 'Course fee', price: priceText(c),
      cta: 'Ask about this course', formLabel: 'Course: ' + c.title
    };
  });

  // Build the course cards
  const grid = document.getElementById('courseGrid');
  if (!grid) return;
  COURSES.forEach(function (c) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'course-card';
    card.dataset.detail = 'course-' + c.id;
    card.innerHTML =
      '<span class="course-icon">' + c.icon + '</span>' +
      '<h3>' + c.title + '</h3>' +
      '<p>' + c.tagline + '</p>' +
      '<span class="course-chips"><span>' + c.duration + '</span><span>' + c.format + '</span></span>' +
      '<span class="course-foot"><b>' + priceText(c) + '</b><span class="course-more">View course &rarr;</span></span>';
    grid.appendChild(card);
  });
})();
