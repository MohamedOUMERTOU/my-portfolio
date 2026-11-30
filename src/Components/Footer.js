import React from "react";
import { personalDetails, socialMediaUrl, contactDetails } from "../Details";
import { useLanguage } from "../i18n/LanguageContext";

const linkClass = "transition hover:text-sky-500";

function Footer() {
  const { t } = useLanguage();
  const { linkdein, github } = socialMediaUrl;
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto max-width flex flex-col sm:flex-row items-center justify-between gap-3 py-6 text-sm text-dark-content dark:text-light-content">
        <p>
          © {new Date().getFullYear()} {personalDetails.name} · {t("footer.rights")}
        </p>
        <ul className="flex items-center gap-5" aria-label={t("footer.links")}>
          <li>
            <a className={linkClass} href={linkdein} target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a className={linkClass} href={github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </li>
          <li>
            <a className={linkClass} href={`mailto:${contactDetails.email}`}>
              {t("contact.email")}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
