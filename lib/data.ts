export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR" | "AED";
export type Rates = Record<CurrencyCode, number>;

export const CURRENCIES: CurrencyCode[] = ["USD", "EUR", "GBP", "INR", "AED"];
export const BASE_RATES: Rates = { USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.5, AED: 3.67 };
export const SYMBOLS: Record<CurrencyCode, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
  AED: "AED ",
};

export const NAV_LINKS = [
  { label: "Personal", href: "#personal" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
] as const;

export const SPY_IDS = ["personal", "features", "pricing"] as const;

export const TRUST_CHIPS = ["Bank-grade security", "Live rates", "No hidden fees"];

export const STATS = [
  { value: 75, suffix: "K+", label: "Satisfied users globally" },
  { value: 12, suffix: "%", label: "Illustrative cashback benefit" },
  { value: 190, suffix: "+", label: "Countries supported" },
];

export const TICKER_PAIRS: [CurrencyCode, CurrencyCode][] = [
  ["USD", "INR"],
  ["EUR", "INR"],
  ["GBP", "INR"],
  ["USD", "EUR"],
  ["USD", "GBP"],
  ["USD", "AED"],
  ["EUR", "GBP"],
];

export const WALLET_CARDS = [
  { code: "GB", name: "Pound sterling", sub: "GBP · Main balance", amount: "+ £1,240.50", className: "self-end" },
  { code: "IN", name: "Indian rupee", sub: "INR · Savings", amount: "+ ₹83,500", className: "self-start [animation-delay:-2.3s]" },
  { code: "EU", name: "Euro", sub: "EUR · Travel", amount: "+ €750.00", className: "self-end [animation-delay:-4.6s]" },
];

export const PAYMENT_DETAILS = [
  { label: "You send", value: "$812.40" },
  { label: "Fee", value: "$1.20" },
  { label: "Arrives", value: "Today, by 6 PM" },
];

export const FEATURES = [
  { icon: "shield", title: "Security Teams", text: "Security teams work to keep your money safe." },
  { icon: "fingerprint", title: "Authentication", text: "We use top authentication to protect your account." },
  { icon: "landmark", title: "Safety Funds", text: "Hold money with established financial institutions." },
  { icon: "user", title: "Account Place", text: "Place all your account information in one place." },
] as const;

export const VIDEO_STEPS = [
  "Create your account and verify your identity.",
  "Pick a recipient and enter the amount.",
  "Review the live rate and fee before you confirm.",
  "Track your transfer until it lands.",
];

export const BUSINESS_FEATURES = [
  "No payments back office needed",
  "Faster implementation and global roll-out",
  "48-hour support response time",
  "Always benefit from the best rates and features",
];

export const PRICES = { businessMonthly: 29, businessYearly: 23 };

export const FAQS = [
  {
    q: "What is FXORA?",
    a: "FXORA is an international money transfer platform that helps people and businesses move money across borders with greater clarity.",
  },
  {
    q: "How do I send money to a bank account?",
    a: "Choose your recipient, enter the amount, review the exchange rate and applicable fees, then confirm your transfer.",
  },
  {
    q: "How do I verify my identity?",
    a: "Follow the identity verification steps during account setup to help keep your account secure.",
  },
  {
    q: "What happens when I go over the block limit on my free plan?",
    a: "You can review your account limits and available transfer options. Additional fees or restrictions may apply depending on your plan.",
  },
];

export const FOOTER_COLUMNS = [
  { title: "Platform", items: ["Multi-currency Transfers", "International Payments", "Money Transfers"] },
  { title: "Solutions", items: ["Exchange & Pay", "Wallet", "Global Payments", "Transfers"] },
  { title: "Features", items: ["Transfer Tracking", "Exchange Rates", "Currency Exchange"] },
  { title: "Company", items: ["About Us", "Contact", "Careers", "Blog"] },
];

export const SOCIALS = [
  { label: "Facebook", icon: "facebook" },
  { label: "LinkedIn", icon: "linkedin" },
  { label: "X (Twitter)", icon: "twitter" },
] as const;
