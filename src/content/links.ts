/**
 * Link destinations. Entries marked PENDING point to a placeholder anchor until the route exists.
 * The landing page makes no backend calls; authenticated routes belong to the future app.
 */
export const links = {
  /** PENDING: sign-up route for the authenticated application. */
  signup: '#get-started',
  /** PENDING: login route for the authenticated application. */
  login: '#get-started',
  /** PENDING: contact route. */
  contact: '#footer',
  /** PENDING: legal page. */
  privacy: '#footer',
  /** PENDING: legal page. */
  terms: '#footer',
  /** PENDING: company profile URL, supplied by the product owner. */
  linkedin: '#footer',
  /** PENDING: community URL, supplied by the product owner. */
  community: '#footer',
  /** PENDING: contact email, supplied by the product owner. */
  email: '#footer',
} as const
