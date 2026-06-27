export const DELEGATE_CATEGORIES = {
  all: "All Categories",
  "ai-technology-digital-transformation": "AI, Technology & Digital Transformation",
  "leadership-executive-development": "Leadership & Executive Development",
  "mental-health-burnout-resilience": "Mental Health, Burnout & Resilience",
  "mindset-motivation-peak-performance": "Mindset, Motivation & Peak Performance",
  "innovation-change-future-of-work": "Innovation, Change & Future of Work",
  "business-strategy-entrepreneurship": "Business Strategy & Entrepreneurship",
  "sales-negotiation-revenue-growth": "Sales, Negotiation & Revenue Growth",
  "team-building-culture-belonging": "Team Building, Culture & Belonging",
  "diversity-equity-inclusion-womens-empowerment": "Diversity, Equity, Inclusion & Women's Empowerment",
  "marketing-branding-digital-influence": "Marketing, Branding & Digital Influence",
  "emotional-intelligence-interpersonal-skills": "Emotional Intelligence & Interpersonal Skills",
  "ethics-integrity-moral-leadership": "Ethics, Integrity & Moral Leadership",
  "public-speaking-storytelling-communication": "Public Speaking, Storytelling & Communication",
  "sustainability-esg-climate-action": "Sustainability, ESG & Climate Action",
  "coaching-mentorship-personal-development": "Coaching, Mentorship & Personal Development",
  "health-vitality-human-performance": "Health, Vitality & Human Performance",
  "purpose-spirituality-conscious-living": "Purpose, Spirituality & Conscious Living",
} as const;

export type DelegateCategoryKey = keyof typeof DELEGATE_CATEGORIES;

export const DELEGATE_CATEGORY_LIST = Object.entries(DELEGATE_CATEGORIES).map(([key, value]) => ({
  key,
  value,
}));

/**
 * Parses a comma-separated categories string from delegates CSV 
 * and returns matched category keys (excluding "all").
 */
export function getDelegateCategoryKeys(csvCategories: string): string[] {
  if (!csvCategories) return [];
  const parts = csvCategories.split(",").map((p) => p.trim().toLowerCase());
  return Object.entries(DELEGATE_CATEGORIES)
    .filter(([key, val]) => {
      if (key === "all") return false;
      const keyLower = key.toLowerCase();
      const valLower = val.toLowerCase();
      return parts.includes(keyLower) || parts.includes(valLower) || csvCategories.toLowerCase().includes(valLower);
    })
    .map(([key]) => key);
}

/**
 * Parses a comma-separated categories string from delegates CSV 
 * and returns matched category entries (key and display name, excluding "all").
 */
export function getDelegateCategoriesMatched(csvCategories: string): { key: string; value: string }[] {
  if (!csvCategories) return [];
  const parts = csvCategories.split(",").map((p) => p.trim().toLowerCase());
  return Object.entries(DELEGATE_CATEGORIES)
    .filter(([key, val]) => {
      if (key === "all") return false;
      const keyLower = key.toLowerCase();
      const valLower = val.toLowerCase();
      return parts.includes(keyLower) || parts.includes(valLower) || csvCategories.toLowerCase().includes(valLower);
    })
    .map(([key, value]) => ({ key, value }));
}
