/**
 * The pop-up on blog posts, tailored to the search word the post was written for (Brent,
 * 2026-12-23: "the pop up should be tailored on the search word"). Modeled on the Crickets
 * pop-up on talk-commerce.com. Google never says what a visitor typed, so the search word is
 * the one the daily job stored in the post (<!-- gsc-query: ... -->).
 *
 * Brent approves every word here. A post whose search word has no entry shows no pop-up.
 */
export interface Popup {
  /** Short and stable; used in utm_content and the GA4 events. */
  id: string;
  /** Lowercase, exactly as the post's gsc-query marker has it. */
  searchWords: string[];
  headline: string;
  body: string;
}

export const popups: Popup[] = [
  {
    id: 'orange-county-healthcare',
    searchWords: ['healthcare content writing services orange county'],
    headline: 'Need healthcare content for your Orange County practice?',
    body: 'AI wrote this post for people searching "healthcare content writing services orange county". We can plan and publish posts for the searches your patients make, or have a person write them for you.',
  },
];

export const popupButtons = {
  automate: { label: 'Automate with RequestDesk', href: 'https://requestdesk.ai/solutions/automated-content/' },
  human: { label: 'Hire a human writer', href: 'https://contentcucumber.com/' },
} as const;

const byWord = new Map<string, Popup>();
for (const p of popups) {
  for (const w of p.searchWords) {
    if (byWord.has(w)) throw new Error(`src/data/popups.ts lists the search word "${w}" twice.`);
    byWord.set(w, p);
  }
}

export function popupFor(searchWord: string | undefined): Popup | undefined {
  return searchWord ? byWord.get(searchWord.trim().toLowerCase()) : undefined;
}
