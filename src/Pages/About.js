import React from "react";
import Work from "../Components/Work";
import { personalDetails, workDetails, eduDetails } from "../Details";
import { useLanguage } from "../i18n/LanguageContext";

function About() {
  const { t, tr } = useLanguage();
  const about = [].concat(tr(personalDetails.about));
  return (
    <main className="container mx-auto max-width pt-10 pb-16">
      <section aria-labelledby="about-title">
        <h1 id="about-title" className="section-title">
          {t("about.title")}
        </h1>
        <div className="mt-8 rounded-2xl bg-gradient p-[1px] shadow-lg shadow-purple-500/10">
          <div className="space-y-4 rounded-2xl bg-white/90 dark:bg-dark-card/90 backdrop-blur-md p-6 md:p-8">
            {about.map((paragraph) => (
              <p key={paragraph} className="text-content text-base md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-title" className="pt-14">
        <h2 id="experience-title" className="section-title">
          {t("about.work")}
        </h2>
        {/* Timeline: a rail with a node per position */}
        <ol className="relative mt-8 space-y-8 pl-8 md:pl-12">
          <span
            className="absolute left-2 md:left-4 top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-sky-500 via-purple-500 to-pink-600"
            aria-hidden="true"
          />
          {React.Children.toArray(
            workDetails.map(({ Position, Company, Location, Type, Duration, Description }) => (
              <li className="relative">
                <span
                  className="absolute -left-[30px] md:-left-[38px] top-7 h-4 w-4 rounded-full bg-gradient ring-4 ring-slate-50 dark:ring-dark-mode"
                  aria-hidden="true"
                />
                <Work
                  position={Position}
                  company={Company}
                  location={Location}
                  type={Type}
                  duration={Duration}
                  description={Description}
                />
              </li>
            ))
          )}
        </ol>
      </section>

      <section id="education" aria-labelledby="education-title" className="pt-14">
        <h2 id="education-title" className="section-title">
          {t("about.education")}
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
          {React.Children.toArray(
            eduDetails.map(({ Position, Company, Location, Type, Duration }) => (
              <li>
                <Work position={Position} company={Company} location={Location} type={Type} duration={Duration} />
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}

export default About;
