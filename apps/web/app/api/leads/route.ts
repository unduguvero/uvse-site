import { NextResponse, type NextRequest } from "next/server";
import { createHmac } from "node:crypto";
import { areLeadFormsEnabled } from "../../../lib/publication";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 12_000;
const allowedKinds = new Set(["demo", "participation", "partnership", "general"]);
const allowedFields = new Set(["name", "email", "phone", "organization", "community", "role", "topic", "message", "formName"]);
const allowedCommunities = new Set(["undugu-kawangware", "undugu-imara", "not-sure"]);
const allowedTopics = new Set(["participation", "member-help", "administration", "partnership", "demonstration", "general"]);
const allowedRoles = new Set(["", "member", "community-leader", "foundation-team", "partner", "other"]);
const noStore = { "cache-control": "no-store" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class BodyTooLargeError extends Error {}

async function readBoundedBody(request: NextRequest): Promise<string> {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new BodyTooLargeError();
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function json(body: object, status: number) {
  return NextResponse.json(body, { status, headers: noStore });
}

function respond(request: NextRequest, body: { accepted: boolean; error?: string }, status: number) {
  const contentType = request.headers.get("content-type") ?? "";
  const browserForm = !contentType.includes("application/json") && request.headers.get("accept")?.includes("text/html");
  if (!browserForm) return json(body, status);

  const title = body.accepted ? "Request accepted" : "Request not accepted";
  const message = body.accepted
    ? "The enquiry service accepted your request. This does not confirm a booked demonstration or mailbox delivery."
    : "We could not confirm receipt. Use your browser’s Back button to return to the form; your entries may still be available to retry.";
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Undugu Vero</title><style>body{margin:0;background:#f6f5f2;color:#153425;font:16px/1.6 system-ui,sans-serif}main{max-width:42rem;margin:12vh auto;padding:2rem;background:white;border:1px solid #d9e1d7;border-radius:1rem}a{color:#006345;font-weight:650}h1{line-height:1.15}</style></head><body><main><a href="/">Undugu Vero</a><h1>${title}</h1><p>${message}</p><a href="/contact">Return to Undugu Vero</a></main></body></html>`;
  return new Response(html, { status, headers: { ...noStore, "content-type": "text/html; charset=utf-8" } });
}

function validSender(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /[\r\n]/.test(trimmed)) return false;
  const bracketed = trimmed.match(/<([^<>]+)>\s*$/);
  return emailPattern.test((bracketed?.[1] ?? trimmed).trim());
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  try {
    if (!origin || new URL(origin).host !== request.nextUrl.host) return json({ accepted: false, error: "invalid_origin" }, 403);
  } catch {
    return json({ accepted: false, error: "invalid_origin" }, 403);
  }
  const contentType = request.headers.get("content-type") ?? "";
  const jsonSubmission = contentType.includes("application/json");
  const formSubmission = contentType.includes("application/x-www-form-urlencoded");
  if (!jsonSubmission && !formSubmission) return respond(request, { accepted: false, error: "invalid_content_type" }, 415);
  const contentLength = request.headers.get("content-length");
  if (contentLength && (!/^\d+$/.test(contentLength) || Number(contentLength) > MAX_BODY_BYTES)) {
    return respond(request, { accepted: false, error: "request_too_large" }, 413);
  }

  let payload: Record<string, unknown>;
  try {
    const rawBody = await readBoundedBody(request);
    payload = jsonSubmission ? JSON.parse(rawBody) as Record<string, unknown> : Object.fromEntries(new URLSearchParams(rawBody));
  } catch (error) {
    if (error instanceof BodyTooLargeError) return respond(request, { accepted: false, error: "request_too_large" }, 413);
    return respond(request, { accepted: false, error: "invalid_request" }, 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return respond(request, { accepted: false, error: "invalid_request" }, 400);
  if (new TextEncoder().encode(JSON.stringify(payload)).byteLength > MAX_BODY_BYTES) return respond(request, { accepted: false, error: "request_too_large" }, 413);
  if (typeof payload.website === "string" && payload.website.trim()) {
    // Accept the honeypot silently while never passing spam to the provider.
    return respond(request, { accepted: true }, 202);
  }

  const kind = typeof payload.kind === "string" ? payload.kind : "";
  if (!allowedKinds.has(kind)) return respond(request, { accepted: false, error: "invalid_kind" }, 422);
  const fields: Record<string, string> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (["kind", "website", "formName"].includes(key)) continue;
    if (!allowedFields.has(key) || typeof value !== "string") return respond(request, { accepted: false, error: "invalid_field" }, 422);
    fields[key] = value.trim().slice(0, key === "message" ? 3000 : 300);
  }

  const { name = "", email = "", phone = "", organization = "", community = "", role = "", topic = "", message = "" } = fields;
  if (!name || name.length > 120 || !message || message.length > 3000 || (!email && !phone)) return respond(request, { accepted: false, error: "invalid_fields" }, 422);
  if (email && (email.length > 254 || !emailPattern.test(email))) return respond(request, { accepted: false, error: "invalid_email" }, 422);
  if (phone && !/^[+()\d\s.-]{7,48}$/.test(phone)) return respond(request, { accepted: false, error: "invalid_phone" }, 422);
  if (community && !allowedCommunities.has(community)) return respond(request, { accepted: false, error: "invalid_community" }, 422);
  if (role && !allowedRoles.has(role)) return respond(request, { accepted: false, error: "invalid_role" }, 422);
  if (topic && !allowedTopics.has(topic)) return respond(request, { accepted: false, error: "invalid_topic" }, 422);
  if (kind === "partnership" && !organization) return respond(request, { accepted: false, error: "organization_required" }, 422);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.MARKETING_TO_EMAIL;
  if (!areLeadFormsEnabled() || !apiKey || !from || !validSender(from) || !to || !emailPattern.test(to.trim())) {
    return respond(request, { accepted: false, error: "delivery_not_configured" }, 503);
  }

  const requestKey = request.headers.get("idempotency-key") ?? (formSubmission
    ? createHmac("sha256", apiKey).update(JSON.stringify({ kind, fields })).digest("hex")
    : "");
  if (!requestKey || !/^[a-f0-9-]{20,80}$/i.test(requestKey)) return respond(request, { accepted: false, error: "invalid_request_key" }, 400);

  const labels: Record<string, string> = {
    demo: "Demonstration request",
    participation: "Community participation enquiry",
    partnership: "Partnership enquiry",
    general: "General enquiry",
  };
  const text = [
    `Request type: ${labels[kind]}`,
    `Name: ${name}`,
    email ? `Email: ${email}` : "",
    phone ? `Phone: ${phone}` : "",
    organization ? `Organization: ${organization}` : "",
    community ? `Community: ${community}` : "",
    role ? `Role: ${role}` : "",
    topic ? `Topic: ${topic}` : "",
    "",
    "Message:",
    message,
  ].filter(Boolean).join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
        "idempotency-key": requestKey,
      },
      body: JSON.stringify({
        from,
        to: [to.trim()],
        subject: `Undugu Vero website: ${labels[kind].toLowerCase()}`,
        text,
        ...(email ? { reply_to: email } : {}),
      }),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return respond(request, { accepted: false, error: "delivery_not_confirmed" }, 502);
    const result = await response.json() as { id?: unknown };
    if (typeof result.id !== "string" || !result.id) return respond(request, { accepted: false, error: "delivery_not_confirmed" }, 502);
    return respond(request, { accepted: true }, 202);
  } catch {
    return respond(request, { accepted: false, error: "delivery_not_confirmed" }, 502);
  }
}
