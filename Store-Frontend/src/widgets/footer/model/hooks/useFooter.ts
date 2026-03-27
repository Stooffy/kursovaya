import {
  FOOTER_COMPANY_DESCRIPTION,
  FOOTER_COMPANY_DETAILS,
  FOOTER_CONTACTS,
  FOOTER_LEGAL_LINKS,
  FOOTER_QUICK_LINKS,
} from '../constants';

export const useFooter = () => {
  return {
    currentYear: new Date().getFullYear(),
    quickLinks: FOOTER_QUICK_LINKS,
    legalLinks: FOOTER_LEGAL_LINKS,
    companyDescription: FOOTER_COMPANY_DESCRIPTION,
    companyDetails: FOOTER_COMPANY_DETAILS,
    contacts: FOOTER_CONTACTS,
  };
};
