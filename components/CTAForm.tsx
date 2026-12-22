"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm } from "@formspree/react";
import { useRouter } from "next/navigation";
import { fieldOrder, validateForm, type FormErrors, type FormValues } from "@/lib/validation";
import Icon from "./Icon";

const fields = [
  { name: "name", label: "Full Name", placeholder: "Your full name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Active Email", placeholder: "you@example.com", type: "email", autoComplete: "email", required: true },
  { name: "whatsapp", label: "WhatsApp Number", placeholder: "+977 98XXXXXXXX", type: "tel", autoComplete: "tel", required: true },
  { name: "business", label: "Business Name", placeholder: "Your business name", type: "text", autoComplete: "organization", required: true },
  { name: "website", label: "Website or Facebook URL", placeholder: "https://yourbusiness.com", type: "url", autoComplete: "url", required: false },
] as const;

export default function CTAForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const submitting = useRef(false);
  const [formState, submitToFormspree, resetFormspree] = useForm<FormValues>("moeddrgk");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("");
  const pending = formState.submitting;
  const submissionMessage = formState.succeeded
    ? "Thanks! Your consultation request was sent successfully. We will contact you on WhatsApp soon."
    : formState.errors
      ? "We couldn't send your request. Please check your connection and try again."
      : status;
  const submissionIsError = Boolean(formState.errors) || (!formState.succeeded && Boolean(status));

  useEffect(() => {
    if (!formState.succeeded) return;
    const redirectTimer = window.setTimeout(() => router.push("/thank-you"), 1500);
    return () => window.clearTimeout(redirectTimer);
  }, [formState.succeeded, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || formState.submitting || formState.succeeded) return;
    setStatus("");
    const form = event.currentTarget;
    const values = Object.fromEntries(fieldOrder.map((name) => [name, String(form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${name}`)?.value ?? "")])) as FormValues;
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    const firstError = fieldOrder.find((name) => nextErrors[name]);
    if (firstError) {
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }
    if (String(form.querySelector<HTMLInputElement>("#company-website")?.value ?? "")) {
      setStatus("Unable to send your request. Please try again.");
      return;
    }
    submitting.current = true;
    try {
      await submitToFormspree(event);
    } catch {
      setStatus("We couldn't send your request. Please check your connection and try again.");
    } finally {
      submitting.current = false;
    }
  }

  function clearError(name: keyof FormValues) {
    if (formState.errors || formState.succeeded) resetFormspree();
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (status && !formState.succeeded) setStatus("");
  }

  return (
    <section id="book-call" className="scroll-mt-8 px-5 py-20 sm:px-8 sm:py-24" aria-labelledby="form-title">
      <div className="mx-auto max-w-[680px]">
        <div className="text-center">
          <span className="icon-tile mx-auto"><Icon name="calendar" /></span>
          <h2 id="form-title" className="section-heading mt-5">Book the Call</h2>
          <p className="mt-4 text-base font-semibold text-ink">1-Hour One-to-One Consultation</p>
          <p className="mt-2 text-base text-body">Your Free 10-Day Marketing Plan</p>
        </div>
        <form ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={pending} className="mt-9 rounded-[1.75rem] border border-line bg-mist p-5 shadow-[0_16px_70px_-30px_#00000080] sm:p-9">
          <div className="space-y-5">
            {fields.map((field) => <div key={field.name}>
              <label htmlFor={field.name} className="field-label">{field.label} {field.required ? <span className="text-brand" aria-hidden="true">*</span> : <span className="font-normal text-body">(optional)</span>}</label>
              <input id={field.name} name={field.name} type={field.type} autoComplete={field.autoComplete} required={field.required} placeholder={field.placeholder} className="form-input" aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? `${field.name}-error` : undefined} onChange={() => clearError(field.name)} />
              {errors[field.name] && <p id={`${field.name}-error`} className="field-error" role="alert">{errors[field.name]}</p>}
            </div>)}
            <div>
              <label htmlFor="message" className="field-label">Anything You Want to Say <span className="font-normal text-body">(optional)</span></label>
              <textarea id="message" name="message" placeholder="Tell us about your business…" maxLength={1000} rows={4} className="form-input min-h-[128px] resize-y py-4" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-limit message-error" : "message-limit"} onChange={() => clearError("message")} />
              <p id="message-limit" className="mt-1 text-right text-xs text-body">Maximum 1,000 characters</p>
              {errors.message && <p id="message-error" className="field-error" role="alert">{errors.message}</p>}
            </div>
          </div>
          <div className="honeypot" aria-hidden="true"><label htmlFor="company-website">Leave this field empty</label><input id="company-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" /></div>
          <div aria-live="polite" aria-atomic="true">{submissionMessage && <p className={`mt-5 rounded-xl border p-4 text-sm leading-6 ${submissionIsError ? "border-red-400/30 bg-red-400/5 text-red-200" : "border-green-400/30 bg-green-400/5 text-green-200"}`} role={submissionIsError ? "alert" : "status"}>{submissionMessage}</p>}</div>
          <button className="primary-button mt-6 w-full" type="submit" disabled={pending || formState.succeeded}>{pending ? "Sending..." : formState.succeeded ? "Request Sent" : "Book Free Consultation"}</button>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs leading-6 text-body sm:text-sm"><Icon name="lock" className="h-3.5 w-3.5 shrink-0" />We respect your privacy. No spam.</p>
        </form>
      </div>
    </section>
  );
}
