import nodemailer from "nodemailer"

export const runtime = "nodejs"

/** Emails the contact and job application forms. SMTP settings come from env. */

const MAX_CV_BYTES = 5 * 1024 * 1024
const MAX_BODY_BYTES = MAX_CV_BYTES + 256 * 1024
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const EMAIL = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/

const FORMS = {
  contact: {
    to: () => process.env.CONTACT_TO,
    fields: {
      name: "Name",
      email: "Email",
      phone: "Phone / WhatsApp",
      company: "Company",
      need: "Needs",
      budget: "Budget",
      timeline: "Timeline",
      nda: "NDA requested",
      message: "Project details",
    },
    required: ["name", "email", "need", "message"],
    subject: (v: Record<string, string>) => `Website enquiry: ${v.name}`,
  },
  careers: {
    to: () => process.env.CAREERS_TO,
    fields: {
      role: "Position",
      name: "Name",
      email: "Email",
      phone: "Phone (+91)",
      bio: "Bio",
    },
    required: ["role", "name", "email"],
    subject: (v: Record<string, string>) =>
      `Job application: ${v.role} - ${v.name}`,
  },
} as const

const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  if (hits.size > 5000) hits.clear()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

/** The file's leading bytes must match its extension. */
function cvType(name: string, data: Buffer) {
  const ext = name.toLowerCase().split(".").pop()
  if (ext === "pdf" && data.subarray(0, 1024).includes("%PDF-")) return ext
  if (ext === "docx" && data.subarray(0, 4).toString("hex") === "504b0304")
    return ext
  if (ext === "doc" && data.subarray(0, 4).toString("hex") === "d0cf11e0")
    return ext
  return null
}

const fail = (error: string, status: number) =>
  Response.json({ ok: false, error }, { status })

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? Infinity) > MAX_BODY_BYTES)
    return fail("The file is too large. The maximum size is 5MB.", 413)

  const ip =
    req.headers.get("cf-connecting-ip") ??
    req.headers.get("x-real-ip") ??
    "unknown"
  if (rateLimited(ip))
    return fail("Too many attempts. Please try again in 10 minutes.", 429)

  let data: FormData
  try {
    data = await req.formData()
  } catch {
    return fail("The form could not be read. Please try again.", 400)
  }

  const kind = data.get("form")
  if (kind !== "contact" && kind !== "careers")
    return fail("Unknown form.", 400)
  // Hidden field that only bots fill in
  if (data.get("mi_hp")) return fail("The form could not be sent.", 400)

  const form = FORMS[kind]
  const values: Record<string, string> = {}
  for (const key of Object.keys(form.fields)) {
    const raw = data.get(key)
    const text = typeof raw === "string" ? raw.trim() : ""
    const multiline = key === "message" || key === "bio"
    values[key] = multiline
      ? text.slice(0, 10000)
      : text.replace(/[\r\n]+/g, " ").slice(0, 200)
  }
  if (form.required.some((key) => !values[key]))
    return fail("Please fill in all the required fields.", 400)
  if (!EMAIL.test(values.email))
    return fail("Please enter a valid email address.", 400)

  const attachments: { filename: string; content: Buffer }[] = []
  if (kind === "careers") {
    const cv = data.get("cv")
    if (!(cv instanceof File) || cv.size === 0)
      return fail("Please attach your CV.", 400)
    if (cv.size > MAX_CV_BYTES)
      return fail("The file is too large. The maximum size is 5MB.", 413)
    const content = Buffer.from(await cv.arrayBuffer())
    const ext = cvType(cv.name, content)
    if (!ext) return fail("Please attach a PDF, DOC or DOCX file.", 400)
    const safeName = values.name.replace(/[^\p{L}\p{N} _-]/gu, "").slice(0, 60)
    attachments.push({
      filename: `CV - ${safeName || "applicant"}.${ext}`,
      content,
    })
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  const to = form.to()
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !to) {
    console.error("[forms] SMTP is not configured")
    return fail("The form could not be sent.", 500)
  }

  try {
    const port = Number(SMTP_PORT ?? 465)
    const info = await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        connectionTimeout: 15000,
        socketTimeout: 30000,
      })
      .sendMail({
        from: { name: "Meritorious Infotech Website", address: SMTP_USER },
        to,
        replyTo: { name: values.name, address: values.email },
        subject: form.subject(values),
        text: Object.entries(form.fields)
          .map(([key, label]) => `${label}: ${values[key] || "-"}`)
          .join("\n"),
        attachments,
      })
    console.log(`[forms] ${kind} accepted by SMTP: ${info.response}`)
    return Response.json({ ok: true })
  } catch (error) {
    console.error(`[forms] ${kind} failed:`, error)
    return fail("The form could not be sent.", 502)
  }
}
