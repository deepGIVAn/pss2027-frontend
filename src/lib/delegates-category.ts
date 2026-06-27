export const DELEGATE_CATEGORIES = {
  all: "All Categories",
  "leadership-executive-development": "Leadership & Executive Development",
  "mental-health-burnout-resilience": "Mental Health, Burnout & Resilience",
  "mindset-motivation-peak-performance": "Mindset, Motivation & Peak Performance",
  "emotional-intelligence-interpersonal-skills": "Emotional Intelligence & Interpersonal Skills",
  "public-speaking-storytelling-communication": "Public Speaking, Storytelling & Communication",
  "sales-negotiation-revenue-growth": "Sales, Negotiation & Revenue Growth",
  "team-building-culture-belonging": "Team Building, Culture & Belonging",
} as const;

export type DelegateCategoryKey = keyof typeof DELEGATE_CATEGORIES;

export const DELEGATE_CATEGORY_LIST = Object.entries(DELEGATE_CATEGORIES).map(([key, value]) => ({
  key,
  value,
}));
