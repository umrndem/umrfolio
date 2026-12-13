import { homeContent } from "@/content/home";
import { profile } from "@/content/profile";
import { getSiteUrl } from "@/content/site-settings";
import type { ContactPayload } from "./contact";

type ContactMessage = Pick<ContactPayload, "name" | "email" | "message">;

export type SendResult =
  | { ok: true }
  | { ok: false; error: string };

// Mail clients need inline colors. These mirror the canvas, dock and field
// markers from globals.css, without requiring stylesheets or web fonts.
const colors = {
  canvas: "#eaeae6",
  paper: "#f6f6f2",
  ink: "#111111",
  muted: "#535353",
  rule: "#c2c2bc",
  accent: "#d91811",
  link: "#b51313",
  dock: "#151515",
  white: "#ffffff",
  lilac: "#c3adff",
  sky: "#9cbfff",
  lime: "#ccff49",
  dark: {
    canvas: "#0c0c0c",
    paper: "#161616",
    ink: "#f5f5f0",
    muted: "#bcbcb6",
    rule: "#464646",
    accent: "#ff3527",
    link: "#f15b59",
  },
} as const;

const sans = "Arial, Helvetica, sans-serif";
const mono = "'Courier New', Courier, monospace";
const table = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';
const copy = homeContent.footer.form;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function headerSafeName(value: string): string {
  return value.replace(/["<>\r\n]+/g, " ").trim();
}

function field(number: string, color: string, label: string, html: string) {
  return `<tr>
    <td class="rule" style="border-top:1px solid ${colors.rule};padding:20px 0;">
      <table ${table} style="table-layout:fixed;">
        <tr>
          <td width="48" valign="top" aria-hidden="true" style="width:48px;padding-top:2px;">
            <div style="width:32px;height:32px;border-radius:50%;text-align:center;background-color:${color};color:${colors.ink};font:700 12px/32px ${mono};">${number}</div>
          </td>
          <td valign="top" style="word-wrap:break-word;word-break:break-word;overflow-wrap:anywhere;">
            <h2 class="muted" style="margin:0 0 5px;color:${colors.muted};font:700 12px/16px ${mono};letter-spacing:1px;text-transform:uppercase;">${escapeHtml(label)}</h2>
            <div class="ink" dir="auto" style="color:${colors.ink};font:400 17px/26px ${sans};">${html}</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>`;
}

// The owner and the sender share one message. All essential information
// stays in live text even when the recipient blocks remote images.
function buildHtml(data: ContactMessage, site: URL): string {
  const owner = escapeHtml(profile.name);
  const origin = escapeHtml(site.origin);
  const email = escapeHtml(data.email).replace("@", "@<wbr>");
  const address = escapeHtml(encodeURIComponent(data.email).replace("%40", "@"));
  const message = escapeHtml(data.message).replace(/\r\n?|\n/g, "<br>");
  const emailLink = `<a class="link" href="mailto:${address}" style="color:${colors.link};text-decoration:underline;text-underline-offset:3px;">${email}</a>`;
  const { dark } = colors;

  return `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="x-apple-disable-message-reformatting">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <title>Portfolio message for ${owner}</title>
    <style>
      :root { color-scheme: light dark; supported-color-schemes: light dark; }
      table { border-collapse: collapse; mso-table-lspace: 0; mso-table-rspace: 0; }
      @media (min-width: 541px) {
        .gutter { padding-left: 32px !important; padding-right: 32px !important; }
        .heading { font-size: 60px !important; line-height: 56px !important; letter-spacing: -3.6px !important; }
        .author { font-size: 17px !important; }
      }
      @media (max-width: 540px) {
        .outer { padding: 0 !important; }
        .lead { padding-top: 26px !important; padding-bottom: 26px !important; }
        .heading { font-size: 40px !important; line-height: 39px !important; letter-spacing: -2px !important; }
      }
      @media (prefers-color-scheme: dark) {
        .canvas { background-color: ${dark.canvas} !important; }
        .paper { background-color: ${dark.paper} !important; }
        .ink { color: ${dark.ink} !important; }
        .muted { color: ${dark.muted} !important; }
        .rule { border-color: ${dark.rule} !important; }
        .accent { color: ${dark.accent} !important; }
        .link { color: ${dark.link} !important; }
      }
      [data-ogsc] .canvas { background-color: ${dark.canvas} !important; }
      [data-ogsc] .paper { background-color: ${dark.paper} !important; }
      [data-ogsc] .ink { color: ${dark.ink} !important; }
      [data-ogsc] .muted { color: ${dark.muted} !important; }
      [data-ogsc] .rule { border-color: ${dark.rule} !important; }
      [data-ogsc] .accent { color: ${dark.accent} !important; }
      [data-ogsc] .link { color: ${dark.link} !important; }
    </style>
  </head>
  <body class="canvas" style="margin:0;padding:0;background-color:${colors.canvas};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">A copy of the message sent to ${owner} through ${escapeHtml(site.host)}.</div>
    <table ${table} lang="en" dir="ltr" class="canvas" bgcolor="${colors.canvas}">
      <tr>
        <td class="outer" align="center" style="padding:32px 12px;">
          <!--[if mso]><table role="presentation" width="600" align="center"><tr><td><![endif]-->
          <table ${table} class="paper" bgcolor="${colors.paper}" style="max-width:600px;table-layout:fixed;text-align:left;">
            <tr>
              <td class="gutter" bgcolor="${colors.dock}" style="padding:18px 20px;">
                <table ${table}>
                  <tr>
                    <td width="56" style="width:56px;"><img src="${origin}/images/email/mark.png" width="36" alt="" style="display:block;height:auto;border:0;"></td>
                    <td class="author" style="color:${colors.white};font:700 15px/22px ${sans};letter-spacing:-0.4px;">${owner}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="gutter lead" style="padding:32px 20px;">
                <table ${table} style="table-layout:fixed;">
                  <tr>
                    <td valign="middle">
                      <h1 class="ink heading" style="margin:0;color:${colors.ink};font:700 36px/36px ${sans};letter-spacing:-1.8px;">Message<br><span class="accent" style="color:${colors.accent};">sent.</span></h1>
                    </td>
                    <td class="envelope" width="28%" valign="middle" align="right" style="width:28%;">
                      <img src="${origin}/images/email/envelope.png" width="150" alt="" style="display:block;width:100%;max-width:150px;height:auto;border:0;">
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="gutter" style="padding:0 20px 12px;">
                <table ${table} style="table-layout:fixed;">
                  ${field("01", colors.lilac, copy.nameLabel, escapeHtml(data.name))}
                  ${field("02", colors.sky, copy.emailLabel, emailLink)}
                  ${field("03", colors.lime, copy.messageLabel, message)}
                </table>
              </td>
            </tr>
            <tr>
              <td class="gutter" bgcolor="${colors.dock}" style="border-top:3px solid ${colors.accent};padding:0 20px;">
                <table ${table}>
                  <tr>
                    <td style="font:700 15px/22px ${sans};">
                      <a href="${origin}/" style="color:${colors.white};display:inline-block;text-decoration:none;padding:17px 0;">${escapeHtml(site.host)} &#8599;</a>
                    </td>
                    <td align="right" style="font:400 12px/18px ${mono};color:${colors.white};text-transform:uppercase;letter-spacing:1px;">${escapeHtml(homeContent.footer.kicker)}</td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
          <!--[if mso]></td></tr></table><![endif]-->
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/**
 * Delivers a contact submission via Resend's HTTP API.
 *
 * Runs on the Cloudflare Workers runtime (plain fetch, no Node SDK). Secrets
 * come from the Worker environment — never from NEXT_PUBLIC_* vars.
 */
export async function sendContactEmail(
  env: CloudflareEnv,
  data: ContactMessage,
): Promise<SendResult> {
  const apiKey = env.RESEND_API_KEY;

  if (!apiKey) {
    return { ok: false, error: "not-configured" };
  }

  const site = getSiteUrl();
  const to = env.CONTACT_INBOX?.trim() || profile.email;
  const fromAddress = env.CONTACT_FROM?.trim() || "noreply@umrndem.com";
  const sender = headerSafeName(data.name);
  const from = `${sender} <${fromAddress}>`;

  const subject = `New portfolio message from ${sender}`;
  const text = [
    `Message sent to ${profile.name}.`,
    "",
    `${copy.nameLabel}: ${data.name}`,
    `${copy.emailLabel}: ${data.email}`,
    "",
    copy.messageLabel,
    data.message,
    "",
    `Sent through ${site.origin}/`,
  ].join("\n");

  let response: Response;

  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        cc: data.email,
        subject,
        html: buildHtml(data, site),
        text,
        reply_to: data.email,
      }),
    });
  } catch {
    return { ok: false, error: "network" };
  }

  if (!response.ok) {
    return { ok: false, error: `provider-${response.status}` };
  }

  return { ok: true };
}
