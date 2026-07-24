"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Loader2,
  Send,
} from "lucide-react";

import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactChannels, contactInfo } from "@/lib/data";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (values.name.trim().length < 2)
      next.name = "Please enter your name (2+ characters).";
    if (!EMAIL_RE.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10)
      next.message = "Message should be at least 10 characters.";
    return next;
  }

  function update(field: keyof typeof values, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data?.error ?? "Something went wrong.");

      setStatus("success");
      setValues({ name: "", email: "", message: "" });
      setServerMessage(
        data?.fallback
          ? "Opening your email client so you can send it directly…"
          : "Thanks! Your message has been sent — I'll reply soon.",
      );

      // Graceful fallback: if the server has no mailer configured, open mailto.
      if (data?.fallback) {
        const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`);
        const body = encodeURIComponent(
          `${values.message}\n\n— ${values.name} (${values.email})`,
        );
        window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
      }
    } catch (err) {
      setStatus("error");
      setServerMessage(
        err instanceof Error ? err.message : "Failed to send. Please email me directly.",
      );
    }
  }

  return (
    <section id="contact" className="section-padding relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Get in touch"
          title={
            <>
              Let&apos;s build something{" "}
              <span className="text-gradient">exceptional</span>
            </>
          }
          description="Have a project, role or collaboration in mind? My inbox is always open."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact channels */}
          <Reveal direction="right" className="flex flex-col gap-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactChannels.map(({ label, value, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="glass glass-hover group flex items-center gap-4 rounded-2xl p-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-secondary transition-colors group-hover:text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted">
                      {label}
                    </span>
                    <span className="block truncate font-medium text-foreground">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            {/* Social + resume row */}
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="md" className="flex-1">
                <a
                  href={contactInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="size-4" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="secondary" size="md" className="flex-1">
                <a
                  href={contactInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="size-4" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild size="md" className="flex-1">
                <a href={contactInfo.resumeUrl} download>
                  <Download className="size-4" />
                  Resume
                </a>
              </Button>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="left">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass gradient-border rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5">
                <Field label="Name" htmlFor="name" error={errors.name}>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                </Field>

                <Field label="Email" htmlFor="email" error={errors.email}>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                </Field>

                <Field label="Message" htmlFor="message" error={errors.message}>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project, role or idea…"
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                </Field>

                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      Send message
                    </>
                  )}
                </Button>

                {/* Status message (polite live region) */}
                {status !== "idle" && status !== "submitting" && serverMessage && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    aria-live="polite"
                    className={`flex items-center gap-2 text-sm font-medium ${
                      status === "success" ? "text-[#22C55E]" : "text-[#EF4444]"
                    }`}
                  >
                    {status === "success" ? (
                      <CheckCircle2 className="size-4 shrink-0" />
                    ) : (
                      <ArrowUpRight className="size-4 shrink-0" />
                    )}
                    {serverMessage}
                  </motion.p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="font-mono text-xs uppercase tracking-wider text-muted"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-xs font-medium text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
