export type FormValues = {
  name: string;
  email: string;
  whatsapp: string;
  business: string;
  website: string;
  message: string;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const fieldOrder: (keyof FormValues)[] = [
  "name", "email", "whatsapp", "business", "website", "message",
];

export function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your active email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  const digits = values.whatsapp.replace(/[\s+()\-]/g, "");
  if (!/^\d{7,15}$/.test(digits)) {
    errors.whatsapp = "Please enter a WhatsApp number with 7 to 15 digits.";
  }
  if (!values.business.trim()) errors.business = "Please enter your business name.";
  if (values.website.trim()) {
    try {
      const url = new URL(values.website.trim());
      if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".")) {
        throw new Error("Invalid URL");
      }
    } catch {
      errors.website = "Please enter a valid URL starting with https:// or http://.";
    }
  }
  if (values.message.length > 1000) errors.message = "Please use 1,000 characters or fewer.";
  return errors;
}
