export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  /** Honeypot. Must stay empty for legitimate submissions. */
  company?: string;
  /** Cloudflare Turnstile token from the client widget. */
  turnstileToken?: string;
};

export type ContactValidationResult =
  | { ok: true; data: Required<Pick<ContactPayload, "name" | "email" | "message">> }
  | { ok: false; error: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const contactFieldLimits = {
  name: { minLength: 2, maxLength: 120 },
  email: { maxLength: 254 },
  message: { minLength: 10, maxLength: 4000 },
} as const;

function outsideLimits(
  value: string,
  { minLength = 0, maxLength }: { minLength?: number; maxLength: number },
) {
  return value.length < minLength || value.length > maxLength;
}

export function validateContactFields(input: ContactPayload) {
  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  return {
    data: { name, email, message },
    errors: {
      name: outsideLimits(name, contactFieldLimits.name)
        ? "Enter a name between 2 and 120 characters."
        : undefined,
      email:
        !emailPattern.test(email) || outsideLimits(email, contactFieldLimits.email)
          ? "Enter a valid email address."
          : undefined,
      message: outsideLimits(message, contactFieldLimits.message)
        ? "Enter a message between 10 and 4,000 characters."
        : undefined,
    },
  };
}

export function validateContactPayload(
  input: ContactPayload,
): ContactValidationResult {
  const { data, errors } = validateContactFields(input);
  const error = errors.name ?? errors.email ?? errors.message;
  return error ? { ok: false, error } : { ok: true, data };
}
