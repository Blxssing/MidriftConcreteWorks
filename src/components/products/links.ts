import { salesTeam, site, whatsappLink } from "@/data/site";

/** The engineer's direct line, taken from the sales team list in site.ts. */
export const engineer = salesTeam.find((m) => m.role === "Engineer");

/** Pre-filled price request for one product (copy plan 4.4). */
export const priceMessage = (product: string) =>
  `Hello Midrift, I would like a price for ${product}. Quantity: … Site location: …`;

/** Pre-filled message for a product family (copy plan 3.3). */
export const familyMessage = (family: string) =>
  `Hello Midrift, I would like a price for ${family}. Product: … Quantity: … Site location: …`;

/** Main sales WhatsApp link with a message (wraps the shared helper). */
export const salesWhatsApp = (message: string) => whatsappLink(message);

/**
 * Click-to-chat link for a specific team member. Same format as whatsappLink()
 * in site.ts, which only targets the main sales number.
 */
export const whatsappTo = (number: string, message: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const engineerMessage = (product: string) =>
  `Hello ${engineer?.name ?? "Midrift"}, I have a question about the specification of ${product}. My project: …`;

export const callHref = site.phoneHref;
export const callLabel = site.phone;
