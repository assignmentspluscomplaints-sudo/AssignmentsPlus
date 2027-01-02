"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SITE } from "@/lib/config";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  region: "Australia" | "United Kingdom" | "Other";
  supportType: string;
  deadline: string;
  message: string;
}

const SUPPORT_TYPES = [
  "Essay Feedback & Coaching",
  "University Assignment Support & Tutoring",
  "Dissertation & Thesis Coaching",
  "Law (AGLC4 / OSCOLA) Audit",
  "Nursing & Healthcare Reflection",
  "MBA & Business Strategy Report",
  "Finance & Accounting Support",
  "Programming & CS Walkthrough",
  "Engineering Technical Report",
  "Academic Proofreading & Editing",
  "PPT Presentation Coaching",
  "Other",
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    region: "Australia",
    supportType: "",
    deadline: "",
    message: "",
  });
  const [status, setStatus] = useState<{ type: "success" | "error" | null; text: string }>({
    type: null,
    text: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let type = searchParams.get("type");
    let count = searchParams.get("count");
    let unit = searchParams.get("unit");
    let level = searchParams.get("level");
    let deadlineLabel = searchParams.get("deadline");
    let estimate = searchParams.get("estimate");
    let currency = searchParams.get("currency");

    try {
      const stored = sessionStorage.getItem("ap_quote_prefill");
      if (stored) {
        const parsed = JSON.parse(stored) as Record<string, string>;
        type = type || parsed.type || null;
        count = count || parsed.count || null;
        unit = unit || parsed.unit || null;
        level = level || parsed.level || null;
        deadlineLabel = deadlineLabel || parsed.deadline || null;
        estimate = estimate || parsed.estimate || null;
        currency = currency || parsed.currency || null;
        sessionStorage.removeItem("ap_quote_prefill");
      }
    } catch {
      // Ignore storage access errors
    }

    if (type || estimate) {
      const prefill = [
        estimate ? `Calculator Estimate: ${estimate} (${currency || "AUD"})` : "",
        level ? `Level: ${level}` : "",
        count ? `Volume: ${count} ${unit || "words"}` : "",
        deadlineLabel ? `Turnaround: ${deadlineLabel}` : "",
        "Topic & rubric notes: ",
      ]
        .filter(Boolean)
        .join(" | ");

      setForm((prev) => ({
        ...prev,
        region: currency === "GBP" ? "United Kingdom" : "Australia",
        supportType: type || prev.supportType,
        message: prev.message || prefill,
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.supportType || form.message.trim().length < 15) {
      setStatus({
        type: "error",
        text: "Please complete your name, email, support type, and a short note (15+ characters).",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: null, text: "" });

    try {
      const payload = new FormData();
      payload.append("access_key", SITE.web3FormsKey);
      payload.append("subject", `[AssignmentsPlus · ${form.region}] ${form.supportType} — ${form.fullName}`);
      payload.append("from_name", form.fullName);
      payload.append("replyto", form.email);
      payload.append("name", form.fullName);
      payload.append("email", form.email);
      payload.append("Region", form.region);
      payload.append("Phone / WhatsApp", form.phone || "Not provided");
      payload.append("Support Type", form.supportType);
      payload.append("Deadline", form.deadline || "Flexible");
      payload.append("message", form.message);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        if (typeof window !== "undefined") {
          const w = window as unknown as {
            dataLayer?: Record<string, unknown>[];
          };
          w.dataLayer = w.dataLayer || [];
          w.dataLayer.push({
            event: "generate_lead",
            form_name: "contact_quote_form",
            region: form.region,
            support_type: form.supportType,
          });
        }
        setStatus({
          type: "success",
          text: "Request received! Our AU/UK academic support desk will reply shortly.",
        });
        setForm({
          fullName: "",
          email: "",
          phone: "",
          region: "Australia",
          supportType: "",
          deadline: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          text: data.message || `Could not submit right now. Email us at ${SITE.supportEmail}.`,
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: `Network error. Please email ${SITE.supportEmail} or message us on WhatsApp.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    border: "1px solid var(--rule-strong)",
    background: "var(--paper)",
    color: "var(--ink)",
    borderRadius: "var(--r-sm)",
    padding: "0.78rem 0.95rem",
    fontSize: "0.95rem",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--font-mono)",
    fontSize: "0.72rem",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "var(--graphite)",
    marginBottom: "0.35rem",
    fontWeight: 600,
  };

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={handleSubmit}
      style={{
        background: "#ffffff",
        border: "1px solid var(--rule-strong)",
        borderRadius: "var(--r-lg)",
        padding: "clamp(1.4rem, 3vw, 2.25rem)",
        boxShadow: "0 20px 55px rgba(14, 14, 17, 0.05)",
        display: "grid",
        gap: "1.1rem",
      }}
      toolname="submit_academic_enquiry"
      tooldescription="Submit an ethical academic support enquiry to AssignmentsPlus."
    >
      <input type="hidden" name="access_key" value={SITE.web3FormsKey} />
      <input
        type="hidden"
        name="subject"
        value={`[AssignmentsPlus · ${form.region}] ${form.supportType || "General Enquiry"} — ${form.fullName || "Client"}`}
      />
      <input type="hidden" name="from_name" value={form.fullName || "AssignmentsPlus Website"} />
      <input type="hidden" name="replyto" value={form.email} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "1rem" }}>
        <div style={{ minWidth: 0 }}>
          <label htmlFor="ap-name" style={labelStyle}>Full Name *</label>
          <input
            id="ap-name"
            name="name"
            type="text"
            required
            style={inputStyle}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
          />
        </div>
        <div style={{ minWidth: 0 }}>
          <label htmlFor="ap-email" style={labelStyle}>Email *</label>
          <input
            id="ap-email"
            name="email"
            type="email"
            required
            style={inputStyle}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@university.edu.au or .ac.uk"
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "1rem" }}>
        <div style={{ minWidth: 0 }}>
          <label htmlFor="ap-phone" style={labelStyle}>Phone / WhatsApp</label>
          <input
            id="ap-phone"
            name="phone"
            type="tel"
            style={inputStyle}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+61 or +44..."
          />
        </div>
        <div style={{ minWidth: 0 }}>
          <label htmlFor="ap-region" style={labelStyle}>Country Desk</label>
          <select
            id="ap-region"
            name="region"
            style={inputStyle}
            value={form.region}
            onChange={(e) =>
              setForm({ ...form, region: e.target.value as FormState["region"] })
            }
          >
            <option value="Australia">Australia (AUD · AEST/AWST)</option>
            <option value="United Kingdom">United Kingdom (GBP · GMT/BST)</option>
            <option value="Other">Other Region</option>
          </select>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "1rem" }}>
        <div style={{ minWidth: 0 }}>
          <label htmlFor="ap-type" style={labelStyle}>Support Type *</label>
          <select
            id="ap-type"
            name="support_type"
            required
            style={inputStyle}
            value={form.supportType}
            onChange={(e) => setForm({ ...form, supportType: e.target.value })}
          >
            <option value="">Select discipline</option>
            {SUPPORT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div style={{ minWidth: 0 }}>
          <label htmlFor="ap-deadline" style={labelStyle}>Target Deadline</label>
          <input
            id="ap-deadline"
            name="deadline"
            type="date"
            style={inputStyle}
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label htmlFor="ap-message" style={labelStyle}>Brief, Word Count &amp; Feedback Needed *</label>
        <textarea
          id="ap-message"
          name="message"
          rows={5}
          required
          style={{ ...inputStyle, resize: "vertical" }}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us your subject, referencing style (AGLC4, OSCOLA, APA 7th, Harvard), and where you want feedback..."
        />
      </div>

      {status.type && (
        <div
          role="status"
          style={{
            padding: "0.85rem 1rem",
            borderRadius: "var(--r-sm)",
            fontSize: "0.92rem",
            fontWeight: 500,
            background:
              status.type === "success"
                ? "rgba(19, 111, 82, 0.12)"
                : "rgba(217, 56, 30, 0.12)",
            color: status.type === "success" ? "var(--emerald)" : "var(--vermilion-deep)",
          }}
        >
          {status.text}
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}>
        <button type="submit" disabled={submitting} className="btnAccent">
          {submitting ? "Sending..." : "Send Confidential Request →"}
        </button>
        <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
          Protected over HTTPS · Ethical tutoring &amp; feedback only.
        </span>
      </div>
    </form>
  );
}
