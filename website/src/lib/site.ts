export const SITE_NAME = "המבט";
export const SITE_FULL_NAME = "המבט – המרכז לבריאות גוף ונפש לאם ולתינוק";
export const SITE_TAGLINE = "המרכז לבריאות גוף ונפש לאם ולתינוק | לפני ואחרי לידה";
export const SITE_DESCRIPTION =
  "מרכז מקצועי המעניק ידע, הכוונה, הכשרה וליווי בתחום בריאות האישה במעגלי החיים, בדגש על תקופת ההיריון, הלידה והתקופה שלאחר הלידה.";
export const INSTITUTE_URL = "https://machon-hamabat.org.il/";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hamabat-center.com"
).replace(/\/$/, "");

export const NAV = [
  { href: "/", label: "דף הבית" },
  { href: "/professionals", label: "הכשרות לנשות מקצוע" },
  { href: "/workshops", label: "קורסים וסדנאות לפני ואחרי לידה" },
  { href: "/consult", label: "ייעוץ" },
  { href: "/contact", label: "יצירת קשר" },
] as const;

export const absoluteUrl = (p: string) =>
  `${SITE_URL}${p.startsWith("/") ? p : `/${p}`}`;

/** Cloudflare sets WORKERS_CI_BRANCH during builds. Any build that is not `main` is a preview (e.g. the admin's draft). */
export const IS_PREVIEW = !!process.env.WORKERS_CI_BRANCH && process.env.WORKERS_CI_BRANCH !== "main";
