const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 3000;
const dataFile = path.join(__dirname, 'consultations.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

app.post('/api/consultation', async (req, res) => {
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

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"AVA Website" <${process.env.EMAIL_USER}>`,
      to: process.env.NOTIFY_EMAIL || 'americanvaassist@gmail.com',
      replyTo: email,
      subject: `Consultation Request - ${practice || name}`,
      text:
        `Submitted: ${record.submittedAt}\n` +
        `Name: ${name}\n` +
        `Practice / Clinic: ${record.practice}\n` +
        `Email: ${email}\n` +
        `Interested Plan: ${record.plan}\n\n` +
        `Practice Needs:\n${details}`
    });

    return res.status(200).json({
      success: true,
      message: 'Consultation request received! We will reach out shortly.'
    });
  } catch (err) {
    console.error('Email error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Saved request, but email failed: ' + err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Website + email backend running on port ${PORT}`);
});
