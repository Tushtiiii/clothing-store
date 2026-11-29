const nodemailer = require('nodemailer');
const logger = console; // Replace with a proper logger if needed

/**
 * Initialise a reusable transporter from environment variables.
 * Required vars: EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS, EMAIL_FROM, EMAIL_SECURE (optional).
 */
function createTransporter() {
  const {
    EMAIL_HOST,
    EMAIL_PORT,
    EMAIL_SECURE,
    EMAIL_USER,
    EMAIL_PASS,
    EMAIL_FROM,
  } = process.env;

  if (!EMAIL_HOST || !EMAIL_PORT || !EMAIL_USER || !EMAIL_PASS || !EMAIL_FROM) {
    logger.warn('Missing email configuration – email sending will be disabled');
    return null;
  }

  return nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT),
    secure: EMAIL_SECURE === 'true',
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });
}

const transporter = createTransporter();

/** Send an email. Returns true on success, false on failure (error logged). */
async function sendMail({ to, subject, html, text }) {
  if (!transporter) {
    logger.warn('Attempted to send email but transporter is not configured');
    return false;
  }
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject,
    text,
    html,
  };
  try {
    await transporter.sendMail(mailOptions);
    logger.info(`Email sent to ${to}: ${subject}`);
    return true;
  } catch (err) {
    logger.error('Email send failure:', err);
    return false; // swallow error for graceful handling
  }
}

module.exports = { sendMail };