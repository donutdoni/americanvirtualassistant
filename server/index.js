const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const dataFile = path.join(__dirname, 'consultations.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

app.post('/api/consultation', (req, res) => {
  const { name, practice, email, plan, details } = req.body;

  if (!name || !email || !details) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name, email, and practice details.'
    });
  }

  const record = {
    id: Date.now(),
    submittedAt: new Date().toISOString(),
    name,
    practice: practice || 'Not provided',
    email,
    plan: plan || 'Not specified',
    details
  };

  let existing = [];
  if (fs.existsSync(dataFile)) {
    try {
      existing = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(dataFile, JSON.stringify(existing, null, 2));

  return res.status(200).json({
    success: true,
    message: 'Consultation request received! We will reach out shortly.'
  });
});

app.listen(PORT, () => {
  console.log(`Website + backend running on port ${PORT}`);
});
