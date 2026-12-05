import React from "react";

// Logo of a technology, or a neutral lettered tile when no logo is available (img: null).
function TechIcon({ name, img, className = "" }) {
  if (!img) {
    return (
      <span
        aria-hidden="true"
        className={`${className} inline-flex items-center justify-center rounded-lg bg-slate-200 font-heading text-xs md:text-sm font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200`}
      >
        {name.slice(0, 2)}
      </span>
    );
  }
  return (
    <img
      className={className}
      src={img}
      alt=""
      loading="lazy"
      draggable="false"
      onError={(e) => (e.currentTarget.style.visibility = "hidden")}
    />
  );
}

export default TechIcon;
