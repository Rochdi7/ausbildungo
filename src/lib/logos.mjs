// One image used by many different employers is a portal's stand-in, not a company logo.
export const isPortalLogo = (url, companyCount) => companyCount >= 5 || /Logo_Ausbildung/i.test(url);
