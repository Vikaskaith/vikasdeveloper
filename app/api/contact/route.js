
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const data = await request.json();

    console.log("API received data:", data);

    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const subject = String(data.subject || "").trim();
    const phone = String(data.phone || "").trim();
    const message = String(data.message || "").trim();

    // Validate required fields
    if (!name || !email || !message) {
      return Response.json(
        {
          success: false,
          message: "Please fill all required fields.",
          received: { name, email, message },
        },
        { status: 400 }
      );
    }

    // Validate field lengths
    if (
      name.length > 100 ||
      email.length > 254 ||
      subject.length > 200 ||
      phone.length > 30 ||
      message.length > 5000
    ) {
      return Response.json(
        { success: false, message: "Invalid form data." },
        { status: 400 }
      );
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, message: "Please enter a valid email." },
        { status: 400 }
      );
    }

    // Check Gmail environment variables
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      throw new Error("Gmail environment variables are missing.");
    }

    // Gmail transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Send email
    await transporter.sendMail({
      from: `"Portfolio Website" <${process.env.GMAIL_USER}>`,
      to: process.env.CONTACT_TO || process.env.GMAIL_USER,
      replyTo: email,
      subject: subject
        ? `Portfolio Contact: ${subject}`
        : "New Portfolio Contact Message",
      text: `
New Contact Form Message

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Subject: ${subject || "Not provided"}

Message:
${message}
      `,
    });

    return Response.json({
      success: true,
      message: "Your message has been sent successfully!",
    });

  } catch (error) {
    console.error("Contact form error:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to send your message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
