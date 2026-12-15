import Link from "next/link";
import { INSTITUTE_URL, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { HomeLogo } from "./icons";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-brand">
          <Link href="/" className="fhome" aria-label={`${SITE_NAME} – לדף הבית`}>
            <HomeLogo className="fbrand" label={SITE_NAME} />
          </Link>
          <span>{SITE_TAGLINE}</span>
        </div>
        <div className="f-side">
          <div className="flinks" role="navigation" aria-label="מידע משפטי">
            <Link href="/accessibility/">הצהרת נגישות</Link>
            <Link href="/privacy/">מדיניות פרטיות</Link>
          </div>
          <a className="inst" href={INSTITUTE_URL} target="_blank" rel="noopener">
            <span>לאתר מכון המבט</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
