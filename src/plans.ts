/**
 * macroChat — plan definitions
 *
 * Ye file plan limits ka source of truth hai *seeding ke liye*.
 * Runtime pe hamesha tenant row se padho, yahan se nahi —
 * kyunki kisi client ko special deal dena ho to sirf DB row badlegi.
 *
 * Naya tenant banate waqt: PLANS[plan] se tenant fields seed karo.
 */

export type PlanId = 'MACRO_BUDDY' | 'MACRO_FRIEND' | 'MACRO_BOSS';

export interface PlanDefinition {
  id: PlanId;
  label: string;
  tagline: string;

  /** Monthly price in INR. Yearly = monthlyInr * 10 (2 months free). */
  monthlyInr: number;
  yearlyInr: number;

  limits: {
    convCap: number;
    sourceLimit: number;
    crawlPageLimit: number;
    historyWindow: number;
    maxOutputTokens: number;
  };

  features: {
    allowSonnet: boolean;
    canExportLeads: boolean;
    canRemoveBadge: boolean;
    whatsappAlerts: boolean;
    humanHandoff: boolean;
    reindexFrequency: 'MANUAL' | 'WEEKLY' | 'DAILY';
    analytics: 'BASIC' | 'FULL' | 'FULL_PLUS_REPORT';
    supportSla: string;
  };
}

export const PLANS: Record<PlanId, PlanDefinition> = {
  MACRO_BUDDY: {
    id: 'MACRO_BUDDY',
    label: 'macroBuddy',
    tagline: 'Chhote business ke liye — sawaal ka jawab, lead capture.',
    monthlyInr: 999,
    yearlyInr: 9999,
    limits: {
      convCap: 100,
      sourceLimit: 1,
      crawlPageLimit: 50,
      historyWindow: 6,
      maxOutputTokens: 200,
    },
    features: {
      allowSonnet: false,
      // Lead export band hai — yahi sabse bada upgrade trigger hai.
      // Client 47 leads dekhta hai, chhoo nahi sakta. Wahi convert karta hai.
      canExportLeads: false,
      canRemoveBadge: false,
      whatsappAlerts: false,
      humanHandoff: false,
      reindexFrequency: 'MANUAL',
      analytics: 'BASIC',
      supportSla: 'Email',
    },
  },

  MACRO_FRIEND: {
    id: 'MACRO_FRIEND',
    label: 'macroFriend',
    tagline: 'Badhte business ke liye — apni branding, leads export.',
    monthlyInr: 2999,
    yearlyInr: 29990,
    limits: {
      convCap: 1000,
      sourceLimit: 5,
      crawlPageLimit: 300,
      historyWindow: 10,
      maxOutputTokens: 400,
    },
    features: {
      allowSonnet: false,
      canExportLeads: true,
      canRemoveBadge: true,
      whatsappAlerts: false,
      humanHandoff: false,
      reindexFrequency: 'WEEKLY',
      analytics: 'FULL',
      supportSla: 'Email, 48 hours',
    },
  },

  MACRO_BOSS: {
    id: 'MACRO_BOSS',
    label: 'macroBoss',
    tagline: 'Poori taakat — smart model, WhatsApp alerts, human handoff.',
    monthlyInr: 7999,
    yearlyInr: 79990,
    limits: {
      convCap: 5000,
      sourceLimit: 999,
      crawlPageLimit: 5000,
      historyWindow: 15,
      maxOutputTokens: 600,
    },
    features: {
      allowSonnet: true,
      canExportLeads: true,
      canRemoveBadge: true,
      whatsappAlerts: true,
      humanHandoff: true,
      reindexFrequency: 'DAILY',
      analytics: 'FULL_PLUS_REPORT',
      supportSla: 'WhatsApp, 12 hours',
    },
  },
};

/** Top-up packs — cap khatam hone par bina full upgrade ke extra conversations. */
export const TOPUP_PACKS = [
  { id: 'SMALL', label: 'Chhota pack', conversations: 500, priceInr: 999, validDays: 60 },
  { id: 'LARGE', label: 'Bada pack', conversations: 2000, priceInr: 2999, validDays: 60 },
] as const;

/** Trial aur grace ki timing — ek jagah, taaki cron aur UI dono same padhein. */
export const LIFECYCLE = {
  trialDays: 90,
  graceDays: 15,
  /** Grace ke dauraan bot chalta hai par bahut kam cap pe. */
  graceConvCap: 30,
  /** Sleeping ke baad itne din data rakha jaata hai, phir delete. */
  dataRetentionDaysAfterSleep: 90,
} as const;

/** Naya tenant banate waqt plan se fields seed karo. */
export function tenantDefaultsFromPlan(planId: PlanId) {
  const p = PLANS[planId];
  return {
    plan: planId,
    priceInr: p.monthlyInr,
    convCap: p.limits.convCap,
    sourceLimit: p.limits.sourceLimit,
    crawlPageLimit: p.limits.crawlPageLimit,
    historyWindow: p.limits.historyWindow,
    maxOutputTokens: p.limits.maxOutputTokens,
    allowSonnet: p.features.allowSonnet,
    canExportLeads: p.features.canExportLeads,
    canRemoveBadge: p.features.canRemoveBadge,
    whatsappAlerts: p.features.whatsappAlerts,
    humanHandoff: p.features.humanHandoff,
  };
}
