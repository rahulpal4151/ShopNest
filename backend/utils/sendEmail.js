const nodemailer = require("nodemailer");

const sendEmail = async (to, subject, message) => {
  const transporter = nodemailer.createTransport({
    // Nodemailer expects a provider name here ("gmail"), not its SMTP hostname.
    // The previous value was ignored and caused connections to localhost:587.
    service: 'gmail',
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  return transporter.sendMail({
    from: process.env.MAIL_USER,
    to,
    subject,
    html: message,
  });
};

module.exports = sendEmail;
