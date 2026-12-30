import nodemailer from "nodemailer"

import { CONTACT } from "@/lib/content/company"

const MAX_CV_BYTES = 5 * 1024 * 1024
const MAX_FIELD_LENGTH = 10_000

const CONTACT_FIELDS = {
  name: "Name",
  email: "Email",
  phone: "Phone / WhatsApp",
  company: "Company",
  need: "Needs",
  budget: "Budget",
  timeline: "Timeline",
  nda: "NDA requested",
  message: "Project details",
}

const JOB_FIELDS = {
  role: "Role",
  name: "Name",
  email: "Email",
  phone: "Phone (form shows +91)",
  bio: "Bio",
}

function fail(error: string, status = 400) {
  return Response.json({ error }, { status })
}

/** Emails a project enquiry or job application to the business inbox. */
export async function POST(request: Request) {
  // Refuse oversized bodies before reading them (CV limit plus form overhead)
  if (Number(request.headers.get("content-length")) > MAX_CV_BYTES + 200_000)
    return fail("Your CV must be 5MB or smaller.", 413)

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return fail("We couldn't read the form. Please try again.")
  }

  const text = (name: string) => {
    const value = form.get(name)
    return typeof value === "string" ? value.trim() : ""
  }

  // Honeypot: people never see this field
  if (text("leave_blank")) return fail("Your message could not be sent.")

  const isJob = form.has("role")
  const fields = isJob ? JOB_FIELDS : CONTACT_FIELDS
  const required = isJob
    ? ["role", "name", "email"]
    : ["name", "email", "need", "message"]

  if (required.some((name) => !text(name)))
    return fail("Please fill in all required fields.")
  if (Object.keys(fields).some((name) => text(name).length > MAX_FIELD_LENGTH))
    return fail("One of your answers is too long. Please shorten it.")
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(text("email")))
    return fail("Please enter a valid email address.")

  const cv = form.get("cv")
  if (isJob) {
    if (!(cv instanceof File) || !cv.size) return fail("Please attach your CV.")
    if (cv.size > MAX_CV_BYTES)
      return fail("Your CV must be 5MB or smaller.", 413)
    if (!/\.(pdf|docx?)$/i.test(cv.name))
      return fail("Your CV must be a PDF, DOC or DOCX file.")
  }

  try {
    if (!process.env.SMTP_PASSWORD) throw new Error("SMTP_PASSWORD is not set")

    await nodemailer
      .createTransport({
        // GoDaddy Workspace Email, where the domain's mailboxes live
        host: process.env.SMTP_HOST || "smtpout.secureserver.net",
        port: 465,
        secure: true,
        auth: {
          user: CONTACT.emails.business,
          pass: process.env.SMTP_PASSWORD,
        },
        connectionTimeout: 10_000,
        socketTimeout: 20_000,
      })
      .sendMail({
        // Sent from our own mailbox so SPF passes; replies go to the visitor
        from: { name: "Website form", address: CONTACT.emails.business },
        to: CONTACT.emails.business,
        replyTo: { name: text("name"), address: text("email") },
        subject: isJob
          ? `Job application: ${text("role")} - ${text("name")}`
          : `Project enquiry: ${text("need")} - ${text("name")}`,
        text: Object.entries(fields)
          .map(([name, label]) => `${label}: ${text(name) || "-"}`)
          .join("\n"),
        attachments:
          isJob && cv instanceof File
            ? [
                {
                  filename: cv.name,
                  content: Buffer.from(await cv.arrayBuffer()),
                },
              ]
            : [],
      })
  } catch (error) {
    console.error("Enquiry email failed:", error)
    return fail(
      `Sorry, your message could not be sent. Please email ${CONTACT.emails.business} instead.`,
      502
    )
  }

  return Response.json({ ok: true })
}
