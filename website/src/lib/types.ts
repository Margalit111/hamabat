export type CourseGroup = "professionals" | "workshops";
export type CourseStatus = "open" | "closed" | "hidden";
export type CourseArt = "institute" | "rise" | "breath";
export type FeatureIcon = "book" | "compass" | "heart" | "people";

export interface Contact {
  phone: string;
  whatsapp: string;
  email: string;
}

export interface Meeting {
  show: boolean;
  /** ISO date (YYYY-MM-DD), shown in Hebrew. Free text is still accepted and shown as is. */
  date?: string;
  time?: string;
  place?: string;
  topic?: string;
  /** ISO date (YYYY-MM-DD). Hidden from the day after. Defaults to `date` when that is an ISO date. */
  hideAfter?: string;
  note?: string;
}

export interface Expert {
  name: string;
  role: string;
}

export interface CourseFeature {
  icon: FeatureIcon;
  title: string;
  text: string;
}

export interface CourseDetails {
  /** Free text for the "opening date" box. When empty, `startDate` is shown instead. */
  start?: string;
  place?: string;
  duration?: string;
  price?: string;
}

export interface ImageRef {
  image: string;
  alt?: string;
  label?: string;
  width?: number;
  height?: number;
}

/** A photo with a caption and a few paragraphs, shown right under the buttons at the top of a course page. */
export interface CourseIntro {
  image?: ImageRef;
  caption?: string;
  /** More people shown under the main photo. Without an image the caption is shown in bold. */
  people?: CoursePerson[];
  paragraphs?: string[];
}

/** A team member / guest lecturer under the course intro photo. */
export interface CoursePerson {
  image?: ImageRef;
  caption: string;
  /** Show the caption in bold (used when there is no photo). */
  strong?: boolean;
}

/** A graduate's recommendation shown as a quote card on a course page. */
export interface CourseTestimonial {
  title?: string;
  paragraphs: string[];
  author?: string;
}

export interface CoursePage {
  /** Content cards shown right under the top of the page. */
  blocks?: CourseBlock[];
  intro?: CourseIntro;
  testimonial?: CourseTestimonial;
  eyebrow?: string;
  heroTitle?: string;
  lead?: string;
  registerPhone?: string;
  brand?: { name: string; logo?: string; width?: number; height?: number };
  ad?: ImageRef;
  featuresTitle?: string;
  featuresHighlight?: string;
  features?: CourseFeature[];
  details?: CourseDetails;
  detailsTitle?: string;
  detailsHighlight?: string;
  detailsLead?: string;
}

export interface Course {
  id: string;
  group: CourseGroup;
  status: CourseStatus;
  tag?: string;
  title: string;
  summary: string;
  art?: CourseArt;
  /** Course that lives on another website: the card links out, no local page. */
  externalUrl?: string;
  /** ISO date (YYYY-MM-DD) of the first lesson: shown on the course page, used for ordering and SEO. */
  startDate?: string;
  /** ISO date (YYYY-MM-DD). The course disappears from the site the day after. */
  hideAfter?: string;
  page?: CoursePage;
}

/** A free-form content card on a course page (goal, audience, topics, certificate...). */
export interface CourseBlock {
  title: string;
  /** "teal" (default) or "pink" background tint. */
  tone?: "teal" | "pink";
  intro?: string;
  paragraphs?: string[];
  itemsTitle?: string;
  items?: string[];
  /** A picture shown right under the card (e.g. a sample certificate). */
  image?: ImageRef;
}

export interface SiteContent {
  contact: Contact;
  meeting: Meeting;
  experts: Expert[];
  courses: Course[];
}
