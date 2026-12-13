import { twMerge } from "tailwind-merge";
const classes = twMerge;

function CheckMark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden={true}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 13 l5 5 L20 6" />
    </svg>
  );
}

function CrossMark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden={true}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
    >
      <path d="M5 5 l14 14 M19 5 L5 19" />
    </svg>
  );
}

function Ornament({ className }) {
  return (
    <svg
      viewBox="0 0 48 24"
      className={className}
      aria-hidden={true}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
    >
      <path d="M4 12 h12" />
      <path d="M32 12 h12" />
      <path d="M24 5 c-6 2 -6 12 0 14 c6 -2 6 -12 0 -14 Z" />
      <path d="M24 9 c-3 1.5 -3 6 0 7.5 c3 -1.5 3 -6 0 -7.5 Z" />
    </svg>
  );
}

function SectionHeading({ n, title, hint, className }) {
  return (
    <div className={classes("mb-7", className)}>
      <div className="flex items-baseline gap-3">
        <span className="smallcaps pt-1 text-primary">{n}</span>
        <h2 className="font-display text-3xl leading-tight sm:text-4xl">
          {title}
        </h2>
      </div>
      {hint && (
        <p className="mt-2 font-mono text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

export { classes, CheckMark, CrossMark, Ornament, SectionHeading };
