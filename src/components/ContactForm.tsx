"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { LinkArrow } from "@/components/LinkArrow";
import { homeContent } from "@/content/home";
import { profile } from "@/content/profile";
import { contactFieldLimits, validateContactFields } from "@/lib/contact";

const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type WidgetSize = "compact" | "normal";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "error-callback"?: () => void;
      "expired-callback"?: () => void;
      theme?: "auto" | "light" | "dark";
      size: WidgetSize;
      action?: string;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

function loadTurnstileScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }
  if (window.turnstile) {
    return Promise.resolve();
  }

  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${TURNSTILE_SCRIPT_SRC}"]`,
  );
  if (existing) {
    return new Promise((resolve) =>
      existing.addEventListener("load", () => resolve(), { once: true }),
    );
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("turnstile")), {
      once: true,
    });
    document.head.appendChild(script);
  });
}

type FormStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; detail: string }
  | { state: "error"; detail: string };

const copy = homeContent.footer.form;

const fields = [
  { name: "name", label: copy.nameLabel, placeholder: copy.namePlaceholder },
  { name: "email", label: copy.emailLabel, placeholder: copy.emailPlaceholder },
  { name: "message", label: copy.messageLabel, placeholder: copy.messagePlaceholder },
] as const;

const emptyFields = { name: "", email: "", message: "" };

export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = window.setTimeout(() => setState("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
    } catch {
      setState("manual");
    }
  }

  return (
    <>
      <button type="button" className="site-footer__copy" onClick={copyAddress} aria-label="Copy email">
        {state === "copied" ? "Copied" : "Copy"}
      </button>
      <span role="status" className={state === "manual" ? "site-footer__manual" : "sr-only"}>
        {state === "copied" && "Email address copied."}
        {state === "manual" && (
          <label>
            Copy this address manually
            <input
              readOnly
              value={profile.email}
              onFocus={(event) => event.currentTarget.select()}
            />
          </label>
        )}
      </span>
    </>
  );
}

export function ContactForm() {
  const formId = useId();
  const honeypotId = `${formId}-company`;
  const [values, setValues] = useState(emptyFields);
  const [showErrors, setShowErrors] = useState(false);
  const { errors } = validateContactFields(values);
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);

  const widgetRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [siteKey, setSiteKey] = useState<string | null>(null);
  const [widgetSize, setWidgetSize] = useState<WidgetSize | null>(null);
  const [token, setToken] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    if (status.state === "success" || status.state === "error") {
      statusRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [status.state]);

  // Follow the site's resolved theme (data-theme is "light" | "dark", already
  // resolved from light/dark/system) and react to toggles.
  useEffect(() => {
    const root = document.documentElement;
    const read = () =>
      setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  // Fetch the public Turnstile site key from the Worker env.
  useEffect(() => {
    let active = true;
    fetch("/api/contact/config")
      .then((res) => res.json())
      .then((data: { siteKey?: string | null }) => {
        if (active && data.siteKey) {
          setSiteKey(data.siteKey);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // The normal challenge has a fixed 300px width, even inside a narrow form.
  useEffect(() => {
    const widget = widgetRef.current;
    if (!widget) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidgetSize(entry.contentRect.width < 300 ? "compact" : "normal");
    });
    observer.observe(widget);
    return () => observer.disconnect();
  }, [siteKey]);

  useEffect(() => {
    if (!siteKey || !widgetSize) {
      return;
    }
    let cancelled = false;

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !widgetRef.current || !window.turnstile) {
          return;
        }
        widgetIdRef.current = window.turnstile.render(widgetRef.current, {
          sitekey: siteKey,
          size: widgetSize,
          theme,
          action: "turnstile-spin-v2",
          callback: (value) => setToken(value),
          "error-callback": () => setToken(""),
          "expired-callback": () => setToken(""),
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
      setToken("");
    };
  }, [siteKey, theme, widgetSize]);

  function resetWidget() {
    setToken("");
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status.state === "submitting") {
      return;
    }

    const invalid = fields.find(({ name }) => errors[name]);
    if (invalid) {
      setShowErrors(true);
      const control = event.currentTarget.elements.namedItem(invalid.name);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    if (siteKey && !token) {
      setStatus({
        state: "error",
        detail: "Please complete the verification first.",
      });
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company,
          turnstileToken: token,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        mode?: string;
      };

      // A local stub accepts the payload, but it cannot deliver an email.
      if (!response.ok || !payload.ok || payload.mode === "stub") {
        resetWidget();
        setStatus({
          state: "error",
          detail: payload.error ?? copy.errorBody,
        });
        return;
      }

      setValues(emptyFields);
      setShowErrors(false);
      setCompany("");
      resetWidget();
      setStatus({
        state: "success",
        detail: copy.successBody,
      });
    } catch {
      resetWidget();
      setStatus({
        state: "error",
        detail: copy.errorBody,
      });
    }
  }

  const busy = status.state === "submitting";

  return (
    <form
      className="contact-form"
      method="post"
      data-state={status.state}
      aria-busy={busy}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="contact-form__fields">
        {fields.map(({ name, label, placeholder }, index) => {
          const id = `${formId}-${name}`;
          const error = showErrors && errors[name];
          const control = {
            id,
            name,
            placeholder,
            ...contactFieldLimits[name],
            required: true,
            readOnly: busy,
            value: values[name],
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${id}-error` : name === "message" ? `${id}-count` : undefined,
            onChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
              setValues({ ...values, [name]: event.target.value });
              if (status.state !== "idle") setStatus({ state: "idle" });
            },
          };

          return (
            <div
              className="contact-form__field"
              key={name}
              data-complete={!errors[name] || undefined}
            >
              <label htmlFor={id}>
                <span className="contact-form__index" aria-hidden="true">
                  <span>0{index + 1}</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="m4 10 4 4 8-9" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
                {label}
              </label>
              {name === "message" ? (
                <>
                  <span className="contact-form__count" id={`${id}-count`}>
                    {values.message.length === 0
                      ? `${contactFieldLimits.message.minLength} characters minimum`
                      : `${values.message.length} / ${contactFieldLimits.message.maxLength}`}
                  </span>
                  <textarea {...control} rows={3} />
                </>
              ) : (
                <input
                  {...control}
                  type={name === "email" ? "email" : "text"}
                  autoComplete={name}
                  autoCapitalize={name === "name" ? "words" : "none"}
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="next"
                />
              )}
              {error && (
                <p className="contact-form__error" id={`${id}-error`}>
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <label className="contact-form__honeypot" htmlFor={honeypotId} aria-hidden="true">
        <span>{copy.honeypotLabel}</span>
        <input
          id={honeypotId}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </label>

      {siteKey ? (
        <div className="contact-form__turnstile" ref={widgetRef} />
      ) : null}

      <div className="contact-form__actions">
        <button className="contact-form__send" type="submit" disabled={busy}>
          {busy ? copy.submittingLabel : copy.submitLabel}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M2 12h19m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <a className="text-link contact-form__mailto" href={`mailto:${profile.email}`}>
          {copy.directEmailLabel} <LinkArrow />
        </a>
      </div>

      <div ref={statusRef} className="contact-form__status" role="status" aria-live="polite">
        {status.state === "success" ? (
          <p>
            <strong>{copy.successTitle}</strong>
            <span>{status.detail}</span>
          </p>
        ) : null}
        {status.state === "error" ? (
          <p className="contact-form__status--error">
            <strong>{copy.errorTitle}</strong>
            <span>{status.detail}</span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
