/**
 * macroChat — API contract
 *
 * YE FILE HI KANOON HAI.
 * Backend aur widget dono isko import karte hain. Backend ne shape badla
 * aur widget update nahi hua -> TypeScript compile time pe hi rok dega.
 * Isi ek file ki wajah se monorepo rakha hai.
 */

// ---------------------------------------------------------------
// GET /api/v1/widget/config
// Widget load hote hi ye call karta hai.
// ---------------------------------------------------------------

export interface WidgetConfigResponse {
  tenantId: string;
  botName: string;
  greeting: string;
  primaryColor: string;
  showBranding: boolean;

  authMode: 'NONE' | 'LEAD_GATE' | 'SITE_SESSION';
  leadGateAfter: number;
  leadGateHardAfter: number;

  /** false ho to widget input disable kar de aur sirf lead form dikhaye. */
  chatEnabled: boolean;
  /** chatEnabled false hone ki wajah — visitor ko kabhi mat dikhana. */
  disabledReason?: 'CAP_REACHED' | 'PLAN_SLEEPING' | 'KILLSWITCH';

  /** Turnstile site key. Null ho to widget bot-check skip kare. */
  turnstileSiteKey: string | null;
}

// ---------------------------------------------------------------
// POST /api/v1/chat   (Server-Sent Events response)
// ---------------------------------------------------------------

export interface ChatRequest {
  /** Widget generated, localStorage mein rakha jaata hai. */
  visitorId: string;
  /** Pehli message pe null, uske baad server se mila hua id. */
  conversationId: string | null;
  message: string;
  /** Kis page se poocha — context ke liye kaam aata hai. */
  pageUrl?: string;
  /** Cloudflare Turnstile token. Backend sabse pehle isi ko check karta hai. */
  turnstileToken?: string;
}

export type ChatStreamEvent =
  /** Sabse pehla event — conversation id lock ho jaata hai. */
  | { type: 'start'; conversationId: string; messageId: string }
  /** Answer ka ek tukda. Widget append karta jaaye. */
  | { type: 'delta'; text: string }
  /** Answer poora hua. */
  | { type: 'done'; cacheHit: boolean; sources: ChatSource[] }
  /** Ab lead form dikhao. */
  | { type: 'gate'; mode: 'SOFT' | 'HARD'; prompt: string }
  /** Kuch rok diya gaya. Visitor ko hamesha friendly text dikhana, code nahi. */
  | { type: 'blocked'; reason: BlockReason; message: string };

export interface ChatSource {
  title: string | null;
  url: string | null;
}

export type BlockReason =
  | 'RATE_LIMIT_IP'
  | 'RATE_LIMIT_TENANT'
  | 'CAP_REACHED'
  | 'PLAN_SLEEPING'
  | 'KILLSWITCH'
  | 'BAD_ORIGIN'
  | 'BOT_CHECK_FAILED';

// ---------------------------------------------------------------
// POST /api/v1/lead
// ---------------------------------------------------------------

export interface LeadRequest {
  visitorId: string;
  conversationId: string | null;
  name?: string;
  phone?: string;
  email?: string;
}

export interface LeadResponse {
  ok: boolean;
  /** Visitor ko dikhane wala thank-you text. */
  message: string;
}

// ---------------------------------------------------------------
// ADMIN — dashboard ke liye
// ---------------------------------------------------------------

export interface UsageSummary {
  periodStart: string;
  periodEnd: string;
  conversations: number;
  messages: number;
  cacheHitRate: number;
  leads: number;
  convCap: number;
  convUsed: number;
  /** Aapke andar ke liye — client ko dikhana zaroori nahi. */
  estimatedCostInr: number;
}

export interface TenantSummary {
  id: string;
  name: string;
  plan: 'MACRO_BUDDY' | 'MACRO_FRIEND' | 'MACRO_BOSS';
  state: 'TRIAL' | 'ACTIVE' | 'GRACE' | 'SLEEPING' | 'ARCHIVED';
  trialEndsAt: string | null;
  convUsed: number;
  convCap: number;
  leadsThisMonth: number;
}

/**
 * macroBuddy pe leads dikhte hain par locked hote hain.
 * Backend `locked: true` ke saath sirf masked rows bhejta hai —
 * poora number kabhi wire pe nahi jaata. Frontend blur se security nahi banti.
 */
export interface LeadListResponse {
  total: number;
  visible: LeadItem[];
  locked: number;
  canExport: boolean;
}

export interface LeadItem {
  id: string;
  name: string | null;
  /** Locked ho to "98765xxxxx" jaisa masked aata hai. */
  phone: string | null;
  email: string | null;
  context: string | null;
  createdAt: string;
  masked: boolean;
}
