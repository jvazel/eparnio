import { analyticsDomainEn } from '../locales/domains/analyticsDomain';
import { authDomainEn } from '../locales/domains/authDomain';
import { budgetToolsDomainEn } from '../locales/domains/budgetToolsDomain';
import { savingsSharedDomainEn } from '../locales/domains/savingsSharedDomain';
import { transactionsDomainEn } from '../locales/domains/transactionsDomain';
import { en } from '../locales/en';
import type { TranslationSchema } from '../locales/fr';

export const enResources: Record<string, unknown> = {
  ...(en as unknown as TranslationSchema),
  authDomain: authDomainEn,
  transactionsDomain: transactionsDomainEn,
  savingsSharedDomain: savingsSharedDomainEn,
  analyticsDomain: analyticsDomainEn,
  budgetToolsDomain: budgetToolsDomainEn
};
