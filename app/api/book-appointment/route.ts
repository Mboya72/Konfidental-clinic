import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple HTML escape to prevent injection in the email body
function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const SERVICE_LABELS: Record<string, string> = {
  "general-dentistry": "General Dentistry",
  "teeth-whitening": "Teeth Whitening",
  "dental-implants": "Dental Implants",
  orthodontics: "Orthodontics",
  "dental-hygiene": "Dental Hygiene",
  other: "Other",
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, date, message } = body;

    // Basic server-side validation
    if (!name || !email || !phone || !service || !date) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const serviceLabel = SERVICE_LABELS[service] ?? service;

    const { data, error } = await resend.emails.send({
      from: "KonfiDental Website <info@konfidental.co.ke>", // replace with verified domain
      to: ["info@konfidental.co.ke"],        // replace with your inbox
      replyTo: email,
      subject: `New Appointment Request — ${escapeHtml(name)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #075874;">New Appointment Request</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 160px;">Name:</td>
              <td style="padding: 8px 0;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold;">Email:</td>
              <td style="padding: 8px 0;">${escapeHtml(email)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
              <td style="padding: 8px 0;">${escapeHtml(phone)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold;">Service:</td>
              <td style="padding: 8px 0;">${escapeHtml(serviceLabel)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold;">Preferred Date:</td>
              <td style="padding: 8px 0;">${escapeHtml(date)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold;">Additional Info:</td>
              <td style="padding: 8px 0;">${escapeHtml(message || "—")}</td>
            </tr>
          </table>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected server error" },
      { status: 500 }
    );
  }
}