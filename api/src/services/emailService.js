import nodemailer from 'nodemailer';

export function confirmationUrl(token) {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  return `${clientUrl.replace(/\/$/, '')}/confirm-email?token=${token}`;
}

export async function sendConfirmationEmail(user, token) {
  const url = confirmationUrl(token);

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return { sent: false, url };
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });

  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: user.email,
    subject: 'Confirm your Smart Lead Pipeline account',
    html: `<p>Hello ${user.name},</p><p>Confirm your account by opening this link:</p><p><a href="${url}">${url}</a></p>`
  });

  return { sent: true, url };
}
