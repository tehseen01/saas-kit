import nodemailer from "nodemailer";

import { env } from "./env";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: false,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASSWORD,
  },
});

export const sendAuthEmail = async ({
  to,
  subject,
  text,
}: {
  to: string;
  subject: string;
  text: string;
}) => {
  const mailOptions = {
    from: `"riazio" <${env.SMTP_USER}>`,
    to: to,
    subject,
    html: text,
  };

  return await transporter.sendMail(mailOptions);
};
