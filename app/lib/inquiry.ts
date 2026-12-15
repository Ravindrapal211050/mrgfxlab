import { SITE } from "./siteContent";

export type Inquiry = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

const clean = (v: string) => v.trim().replace(/\r\n/g, "\n");

/** Rows of the inquiry, skipping empty optional fields. */
function rows(d: Inquiry): [string, string][] {
  const all: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Company", d.company],
    ["Service", d.service],
    ["Budget", d.budget],
  ];
  return all.map(([k, v]) => [k, clean(v)] as [string, string]).filter(([, v]) => v);
}

/** WhatsApp text: *bold* labels render natively in WhatsApp. */
export function whatsappText(d: Inquiry) {
  return [
    `*🚀 New Project Inquiry – ${SITE.name}*`,
    "",
    ...rows(d).map(([k, v]) => `*${k}:* ${v}`),
    "",
    "*Project details:*",
    clean(d.message),
    "",
    `— Sent from the ${SITE.name} website`,
  ].join("\n");
}

export function emailSubject(d: Inquiry) {
  return `Project inquiry: ${clean(d.service) || "General"} – ${clean(d.name)}`;
}

export function emailBody(d: Inquiry) {
  return [
    `Hello ${SITE.name} team,`,
    "",
    "I'd like to discuss a new project. Here are my details:",
    "",
    ...rows(d).map(([k, v]) => `${k}: ${v}`),
    "",
    "Project details:",
    clean(d.message),
    "",
    "Looking forward to hearing from you.",
    "",
    `— Sent from the ${SITE.name} website`,
  ].join("\n");
}

/** wa.me opens the WhatsApp app on phones and WhatsApp Desktop/Web on computers. */
export const whatsappUrl = (d: Inquiry) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(whatsappText(d))}`;

/** mailto: opens the default mail app (Gmail/Mail/Outlook) on every device. */
export const mailtoUrl = (d: Inquiry) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(emailSubject(d))}&body=${encodeURIComponent(emailBody(d))}`;

/** Fallback for computers with no mail app configured. */
export const gmailUrl = (d: Inquiry) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}&su=${encodeURIComponent(
    emailSubject(d),
  )}&body=${encodeURIComponent(emailBody(d))}`;
