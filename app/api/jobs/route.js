"use server";
import nodemailer from "nodemailer";
import { EmailTemplate } from "@/app/api/jobs/EmailTemplate";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { name, email, phone, cv } = await req.json();

  const templateEmail = EmailTemplate({ name, phone });

  const messageToSend = {
    from: `Dionix Ride <${process.env.CONTACT_EMAIL}>`,
    to: process.env.CONTACT_EMAIL,
    subject: "Aplicare Job Site Dionix Ride",
    replyTo: email,
    html: templateEmail,
    attachments: [
      {
        filename: cv.name, // Name of the attachment
        content: cv.data, // Content of the attachment (Base64 or Buffer)
        contentType: cv.type, // MIME type of the attachment (e.g., 'application/pdf', 'image/jpeg')
      },
    ],
  };

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.CONTACT_EMAIL,
      pass: process.env.CONTACT_EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail(messageToSend);

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 },
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
