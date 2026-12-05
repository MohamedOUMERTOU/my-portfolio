import React from "react";
import TiltCard from "./TiltCard";
import { useLanguage } from "../i18n/LanguageContext";

const linkClass =
  "inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-dark-heading dark:text-light-heading border border-slate-200 dark:border-slate-700 transition hover:border-transparent hover:bg-gradient hover:text-white";

const labelClass = "text-xs font-semibold uppercase tracking-wider text-dark-heading dark:text-light-heading";

function Project({ index, title, context, image, screenshot, description, features, contribution, techstack, previewLink, githubLink }) {
  const { t, tr } = useLanguage();
  const number = String(index + 1).padStart(2, "0");
  const name = tr(title);
  const featureList = tr(features);
  return (
    <TiltCard max={6} className="rounded-2xl shadow-xl shadow-slate-200/60 dark:shadow-black/40">
      {/* glass lives on its own layer: backdrop-filter would flatten the 3D children */}
      <span className="glass absolute inset-0 rounded-2xl" aria-hidden="true" />
      <article className="relative flex h-full flex-col p-4" style={{ transformStyle: "preserve-3d" }}>
        <figure className="depth-1 relative overflow-hidden rounded-xl bg-slate-100 dark:bg-dark-mode">
          {image && (
            <img
              className={`aspect-video w-full object-cover ${screenshot ? "object-top" : ""}`}
              src={image}
              alt={`${t(screenshot ? "projects.screenshotOf" : "projects.illustrationOf")} ${name}`}
              width="800"
              height="450"
              loading="lazy"
            />
          )}
          <span className="absolute right-3 top-2 font-heading text-4xl font-extrabold text-white/80 drop-shadow-lg" aria-hidden="true">
            {number}
          </span>
          {image && !screenshot && (
            <figcaption className="absolute bottom-2 left-2 rounded-md bg-black/50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/90">
              {t("projects.illustration")}
            </figcaption>
          )}
        </figure>

        <div className="flex flex-1 flex-col px-1 pt-5" style={{ transformStyle: "preserve-3d" }}>
          {context && (
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">{tr(context)}</p>
          )}
          <h2 className="depth-2 pt-1 font-heading text-lg md:text-xl font-semibold text-dark-heading dark:text-light-heading">
            {name}
          </h2>
          <p className="text-content pt-2 text-sm md:text-base">{tr(description)}</p>

          {featureList && featureList.length > 0 && (
            <div className="pt-4">
              <h3 className={labelClass}>{t("projects.features")}</h3>
              <ul className="list-disc space-y-1 pl-5 pt-2 text-content text-sm marker:text-sky-500">
                {featureList.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {contribution && (
            <div className="pt-4">
              <h3 className={labelClass}>{t("projects.contribution")}</h3>
              <p className="text-content pt-1 text-sm">{tr(contribution)}</p>
            </div>
          )}

          <ul className="flex flex-wrap gap-2 pt-5 mt-auto" aria-label={t("projects.techStack")}>
            {techstack.split(",").map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-sky-50 dark:bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-700 dark:text-sky-300"
              >
                {tech.trim()}
              </li>
            ))}
          </ul>
          {(previewLink || githubLink) && (
            <div className="flex flex-wrap gap-3 pt-5">
              {previewLink && (
                <a href={previewLink} target="_blank" rel="noreferrer noopener" className={linkClass}>
                  <span aria-hidden="true">↗</span> {t("projects.livePreview")}
                  <span className="sr-only">— {name}</span>
                </a>
              )}
              {githubLink && (
                <a href={githubLink} target="_blank" rel="noreferrer noopener" className={linkClass}>
                  <span aria-hidden="true">{"</>"}</span> {t("projects.viewCode")}
                  <span className="sr-only">— {name}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </TiltCard>
  );
}

export default Project;
