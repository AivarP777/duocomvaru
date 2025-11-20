import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 465,
  secure: process.env.SMTP_SECURE === "true", // true = 465, false = 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export async function sendContactEmail({ name, email, message }: ContactPayload) {
  if (!process.env.TO_EMAIL) {
    throw new Error("Missing TO_EMAIL env");
  }

  const info = await transporter.sendMail({
    from: process.env.FROM_EMAIL || process.env.SMTP_USER,
    to: process.env.TO_EMAIL, // hello@duocom.ee
    replyTo: email,
    subject: `Uus sõnum kodulehelt – ${name}`,
    text: `
Nimi: ${name}
Email: ${email}

Sõnum:
${message}
    `.trim(),
    html: `
      <h2>Uus sõnum kodulehelt</h2>
      <p><strong>Nimi:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Sõnum:</strong></p>
      <p>${message.replace(/\n/g, "<br/>")}</p>
    `,
  });

  return info;
}
