/** Everything to fill in before the website goes live. */
export const SITE_URL = 'https://scholareq.example';

/** The service that saves quotation requests (`pnpm dev:site` in scholareq-api). */
export const API_URL = 'http://localhost:4600';

/**
 * Turn on only when the product is final. Until then search engines are kept away, and with
 * this on the build stops while a feature is not built or a contact is missing.
 */
export const LIVE = false;

export const CONTACT = {
  /** With the country code and only numbers, such as 919876543210. */
  whatsapp: '',
  email: '',
};
