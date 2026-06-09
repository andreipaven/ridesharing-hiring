"use server";
import nodemailer from "nodemailer";
import { EmailTemplate } from "@/app/api/contact/EmailTemplate";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { name, email, message } = await req.json();

  const templateEmail = EmailTemplate({ name, message });

  const messageToSend = {
    from: `Company name <${process.env.CONTACT_EMAIL}>`,
    to: process.env.CONTACT_EMAIL,
    subject: "From Company name",
    replyTo: email,
    html: templateEmail,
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
