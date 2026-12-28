export const BRAND = 'Ausbildungo';
const env = process.env;
export const SITE_URL = (env.SITE_URL || '').replace(/\/$/, '');
export const PUBLIC = Boolean(SITE_URL);      // without its final address the site asks search engines to stay away
export const OPERATOR = { name: env.OPERATOR_NAME, address: env.OPERATOR_ADDRESS, email: env.OPERATOR_EMAIL };
export const OPERATOR_READY = Boolean(OPERATOR.name && OPERATOR.address && OPERATOR.email);
