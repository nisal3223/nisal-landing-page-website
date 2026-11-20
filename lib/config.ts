const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function getSiteUrl() {
  if (!configuredSiteUrl) return "http://localhost:3000";
  const url = new URL(configuredSiteUrl);
  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP or HTTPS URL.");
  }
  return url.origin;
}

export const config = {
  siteName: "Digital Nisal",
  siteUrl: getSiteUrl(),
  description:
    "Get a free 10-day marketing plan made for your business. Book your free 1-hour one-to-one AI marketing consultation.",
  whatsappNumber: "9779813222578",
  whatsappMessage:
    "Hi, I just submitted the form for the Free Digital Marketing Consultation. I'd like to know the next steps.",
  formspreeId: (process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "maeobgvv").trim(),
  vimeoUrl: process.env.NEXT_PUBLIC_VIMEO_URL?.trim() ?? "",
};

export const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappMessage)}`;

export const whatsappBookingUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to book the free 1-hour AI marketing consultation and get a 10-day marketing plan for my business.")}`;
