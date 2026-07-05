import type { Review } from "./data";

const KEY = "richie-plumbing-website-reviews";

export interface WebsiteReview extends Review {
  email?: string;
}

export function loadWebsiteReviews(): WebsiteReview[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWebsiteReview(review: WebsiteReview): WebsiteReview[] {
  const all = [review, ...loadWebsiteReviews()];
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* storage unavailable */
  }
  return all;
}
