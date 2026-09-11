import nodemailer from 'nodemailer';

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error('GMAIL_USER and GMAIL_APP_PASSWORD must be configured');
  }

  // Created per send on purpose: Workers cannot create TCP sockets in global scope
  // and share them across requests.
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

export async function sendVerificationEmail(to: string, token: string) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const verifyUrl = `${baseUrl}/api/auth/verify?token=${token}`;

  const transporter = getTransporter();

  const mailOptions = {
    from: `"Midey Foods" <${process.env.GMAIL_USER}>`,
    to,
    subject: 'Verify your Midey Foods account',
    html: `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="background: linear-gradient(135deg, #028014, #014a0c); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">Midey Foods</h1>
        </div>
        <div style="background: #ffffff; padding: 40px 30px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
          <h2 style="color: #111827; font-size: 20px; margin: 0 0 16px 0;">Verify Your Email Address</h2>
          <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 0 0 24px 0;">
            Thank you for creating an account with Midey Foods. Please click the button below to verify your email address and activate your account.
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="${verifyUrl}" 
               style="background: #028014; color: white; padding: 14px 36px; text-decoration: none; border-radius: 8px; font-size: 14px; font-weight: bold; display: inline-block;">
              Verify Email Address
            </a>
          </div>
          <p style="color: #6b7280; font-size: 12px; line-height: 1.6; margin: 0 0 8px 0;">
            Or copy and paste this link in your browser:
          </p>
          <p style="color: #028014; font-size: 12px; word-break: break-all; margin: 0;">
            ${verifyUrl}
          </p>
          <p style="color: #9ca3af; font-size: 12px; margin-top: 24px; border-top: 1px solid #e5e7eb; padding-top: 16px;">
            This link will expire in 24 hours. If you did not create an account, please ignore this email.
          </p>
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
}