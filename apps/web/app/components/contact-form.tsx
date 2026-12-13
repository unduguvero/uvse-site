"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@astryxdesign/core/Button";

type FormKind = "demo" | "participation" | "partnership" | "general";
type FormState = "idle" | "submitting" | "accepted" | "error";

const kindLabels: Record<FormKind, string> = {
  demo: "Demonstration request",
  participation: "Community participation enquiry",
  partnership: "Partnership enquiry",
  general: "General enquiry",
};

export function ContactForm({ kind, enabled, initialCommunity = "not-sure" }: { kind: FormKind; enabled: boolean; initialCommunity?: string }) {
  const [state, setState] = useState<FormState>("idle");
  const [validationError, setValidationError] = useState("");
  const contactMethodId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const previousRequestRef = useRef<{ key: string; body: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError("");
    if (!enabled || state === "submitting") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.get("email") && !data.get("phone")) {
      setValidationError("Add an email address or phone number so the team can reply.");
      form.querySelector<HTMLInputElement>(data.get("email") ? '[name="phone"]' : '[name="email"]')?.focus();
      return;
    }
    const body = JSON.stringify({ ...Object.fromEntries(data.entries()), kind });
    const previousRequest = previousRequestRef.current;
    const key = previousRequest?.body === body ? previousRequest.key : crypto.randomUUID();
    previousRequestRef.current = { key, body };
    setState("submitting");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json", "idempotency-key": key },
        body,
      });
      const result = await response.json() as { accepted?: boolean };
      if (response.ok && result.accepted) {
        setState("accepted");
        previousRequestRef.current = null;
        formRef.current?.reset();
      } else setState("error");
    } catch {
      setState("error");
    }
  }

  return (
    <section className="form-card" aria-labelledby="form-title">
      <div className="form-card__heading">
        <span className="form-card__index">{kindLabels[kind]}</span>
        <h2 id="form-title">{kind === "partnership" ? "Tell us what you would like to explore." : kind === "participation" ? "Tell us how we can direct your question." : kind === "demo" ? "What would you like to understand?" : "How can we direct your enquiry?"}</h2>
      </div>
      {!enabled ? <p className="form-notice" role="status">This request form is inactive. No information entered here will be sent. An approved privacy notice, operator wording and a verified Resend sender are required before requests can be accepted.</p> : null}
      {state === "accepted" ? <p className="form-success" role="status">Your request was accepted by the enquiry service. A demonstration is not booked until a separate confirmation is provided.</p> : null}
      {state === "error" ? <p className="form-error" role="status">We could not confirm receipt. Your entries are still here. Retrying unchanged details reuses the same request key for up to 24 hours; editing them starts a new request.</p> : null}
      {validationError ? <p className="form-error" id={`${contactMethodId}-error`} role="status">{validationError}</p> : null}
      <form ref={formRef} action="/api/leads" method="post" aria-labelledby="form-title" onSubmit={submit}>
        <fieldset disabled={!enabled || state === "submitting"}>
          <legend className="visually-hidden">{kindLabels[kind]} details</legend>
          <input type="hidden" name="kind" value={kind} />
          <input type="hidden" name="formName" value={kindLabels[kind]} />
          <label className="field"><span>Your name</span><input name="name" autoComplete="name" maxLength={120} required /></label>
          <label className="field"><span>Email address <small>(optional)</small></span><input name="email" type="email" autoComplete="email" maxLength={254} aria-describedby={`${contactMethodId}-hint${validationError ? ` ${contactMethodId}-error` : ""}`} /></label>
          <label className="field"><span>Phone number <small>(optional)</small></span><input name="phone" type="tel" autoComplete="tel" maxLength={48} aria-describedby={`${contactMethodId}-hint${validationError ? ` ${contactMethodId}-error` : ""}`} /></label>
          <p className="field-hint" id={`${contactMethodId}-hint`}>Provide an email address or phone number.</p>
          {kind === "partnership" ? <label className="field"><span>Organization</span><input name="organization" autoComplete="organization" maxLength={160} required /></label> : <label className="field"><span>Community</span><select name="community" defaultValue={initialCommunity}><option value="undugu-kawangware">Undugu Kawangware</option><option value="undugu-imara">Undugu Imara</option><option value="not-sure">I’m not sure</option></select></label>}
          {kind === "demo" ? <label className="field"><span>Your role (optional)</span><select name="role" defaultValue=""><option value="">Select if useful</option><option value="member">Member</option><option value="community-leader">Community leader</option><option value="foundation-team">Foundation team</option><option value="partner">External organization</option><option value="other">Other</option></select></label> : null}
          <label className="field"><span>Topic</span><select name="topic" defaultValue={kind === "demo" ? "demonstration" : kind === "general" ? "general" : kind}>
            <option value="participation">Membership or participation</option><option value="member-help">Existing-member help</option><option value="administration">CBO administration</option><option value="partnership">Partnership</option><option value="demonstration">Platform demonstration</option><option value="general">General question</option>
          </select></label>
          <label className="field"><span>{kind === "partnership" ? "What collaboration would you like to discuss?" : "How can we help?"}</span><textarea name="message" rows={5} maxLength={3000} required /></label>
          <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <p className="form-privacy">Please do not include identity documents, passwords, Wallet PINs or financial account details.</p>
          <Button type="submit" label={state === "submitting" ? "Sending request…" : "Send enquiry"} variant="primary" size="lg" isLoading={state === "submitting"} isDisabled={!enabled || state === "submitting"} />
        </fieldset>
      </form>
    </section>
  );
}
