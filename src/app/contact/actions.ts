"use server";

import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export type LeadFormState =
  | { ok: true; message: string }
  | { ok: false; message: string };

function required(value: FormDataEntryValue | null) {
  return typeof value === "string" && value.trim().length > 0;
}

function asTrimmedString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(email: string) {
  if (!email) return true;
  // pragmatic email check (avoids rejecting valid edge cases too aggressively)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string) {
  // allows +, spaces, (), hyphens; requires at least 10 digits total
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && /^[0-9+ ()-]+$/.test(phone);
}

export async function submitLead(
  _prev: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const honeypot = formData.get("company_website");
  if (required(honeypot)) {
    return { ok: true, message: "Thanks. We’ll get back to you shortly." };
  }

  const name = formData.get("name");
  const phone = formData.get("phone");
  const email = formData.get("email");
  const product = formData.get("product");
  const quantity = formData.get("quantity");
  const message = formData.get("message");

  const nameStr = asTrimmedString(name);
  const phoneStr = asTrimmedString(phone);
  const emailStr = asTrimmedString(email);
  const productStr = asTrimmedString(product);
  const quantityStr = asTrimmedString(quantity);
  const messageStr = asTrimmedString(message);

  if (
    !required(name) ||
    !required(phone) ||
    !required(product) ||
    !required(quantity) ||
    !required(message)
  ) {
    return {
      ok: false,
      message: "Please fill all required fields (name, phone, product, quantity, message).",
    };
  }

  if (nameStr.length < 2) {
    return { ok: false, message: "Please enter a valid name." };
  }

  if (!isValidPhone(phoneStr)) {
    return { ok: false, message: "Please enter a valid phone number." };
  }

  if (!isValidEmail(emailStr)) {
    return { ok: false, message: "Please enter a valid email address (or leave it blank)." };
  }

  if (quantityStr.length < 2) {
    return { ok: false, message: "Please enter a valid quantity / requirement." };
  }

  if (messageStr.length < 10) {
    return { ok: false, message: "Message is too short. Please add a few more details." };
  }

  const lead = {
    name: nameStr,
    phone: phoneStr,
    email: emailStr,
    product: productStr,
    quantity: quantityStr,
    message: messageStr,
    createdAt: new Date().toISOString(),
  };

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || site.contact.email;
  const leadTo = process.env.LEAD_TO_EMAIL || site.contact.email;

  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    return {
      ok: false,
      message:
        "Email service is not configured yet. Please call or WhatsApp us, or set SMTP settings in .env.local.",
    };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number(smtpPort),
    secure: Number(smtpPort) === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subject = `New inquiry: ${lead.product} (${lead.quantity})`;

  const text = [
    `New inquiry from ${site.name}`,
    "",
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    lead.email ? `Email: ${lead.email}` : "Email: (not provided)",
    `Product: ${lead.product}`,
    `Quantity: ${lead.quantity}`,
    "",
    "Message:",
    lead.message,
    "",
    `Created at: ${lead.createdAt}`,
  ].join("\n");

  const html = `
    <div style="font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; line-height: 1.5; color: #111827;">
      <h2 style="margin: 0 0 12px;">New inquiry — ${site.name}</h2>
      <p style="margin: 0 0 18px; color:#374151;">
        You received a new packaging inquiry from the website contact form.
      </p>
      <table cellpadding="0" cellspacing="0" style="width:100%; border-collapse: collapse; border: 1px solid #E5E7EB; border-radius: 12px; overflow: hidden;">
        <tr><td style="padding: 10px 12px; background:#F9FAFB; width: 160px;"><strong>Name</strong></td><td style="padding: 10px 12px;">${lead.name}</td></tr>
        <tr><td style="padding: 10px 12px; background:#F9FAFB;"><strong>Phone</strong></td><td style="padding: 10px 12px;">${lead.phone}</td></tr>
        <tr><td style="padding: 10px 12px; background:#F9FAFB;"><strong>Email</strong></td><td style="padding: 10px 12px;">${lead.email || "(not provided)"}</td></tr>
        <tr><td style="padding: 10px 12px; background:#F9FAFB;"><strong>Product</strong></td><td style="padding: 10px 12px;">${lead.product}</td></tr>
        <tr><td style="padding: 10px 12px; background:#F9FAFB;"><strong>Quantity</strong></td><td style="padding: 10px 12px;">${lead.quantity}</td></tr>
        <tr><td style="padding: 10px 12px; background:#F9FAFB; vertical-align: top;"><strong>Message</strong></td><td style="padding: 10px 12px; white-space: pre-wrap;">${lead.message}</td></tr>
      </table>
      <p style="margin: 16px 0 0; color:#6B7280; font-size: 12px;">Created at: ${lead.createdAt}</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: smtpFrom,
      to: leadTo,
      replyTo: lead.email || undefined,
      subject,
      text,
      html,
    });
  } catch (err) {
    console.error("[lead] sendMail failed:", err);
    return {
      ok: false,
      message: "We couldn’t send your inquiry right now. Please try again or call/WhatsApp us.",
    };
  }

  return {
    ok: true,
    message: "Thanks — we received your inquiry and will contact you shortly.",
  };
}

