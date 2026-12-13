import { Fragment } from "react";

function Portrait({ id, className }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden={true}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {id === "grossmutter" && <Grandmother />}
      {id === "vater" && <Father />}
      {id === "mutter" && <Mother />}
      {id === "kind" && <Child />}
    </svg>
  );
}
const shoulders = <path d="M13 56 C17 45 24 41 32 41 C40 41 47 45 51 56" />;

function Grandmother() {
  return (
    <Fragment>
      {shoulders}
      <circle cx="32" cy="27" r="12.5" />
      <path d="M20 24 Q21 13 32 13 Q43 13 44 24" />
      <circle cx="32" cy="8.5" r="4.5" />
      <circle cx="26.5" cy="27" r="4.6" />
      <circle cx="37.5" cy="27" r="4.6" />
      <path d="M31.1 27h1.8" />
      <path d="M27 35.5 Q32 38.5 37 35.5" />
      <path d="M26 44 Q32 47.5 38 44" />
    </Fragment>
  );
}

function Father() {
  return (
    <Fragment>
      {shoulders}
      <circle cx="32" cy="27" r="12.5" />
      <path d="M19.5 23 Q20 12 32 12 Q44 12 44.5 23" />
      <path d="M32 12.5 L29 19" />
      <circle cx="26.5" cy="25" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="37.5" cy="25" r="1.1" fill="currentColor" stroke="none" />
      <path d="M25.5 31.5 Q32 29.5 38.5 31.5" strokeWidth={3.2} />
      <path d="M28.5 36 Q32 38 35.5 36" />
      <path d="M25 43 L32 50 L39 43" />
    </Fragment>
  );
}

function Mother() {
  return (
    <Fragment>
      {shoulders}
      <circle cx="32" cy="27" r="12" />
      <path d="M18.5 36 Q16 12 32 12 Q48 12 45.5 36" />
      <path d="M32 12 L32 17.5" />
      <circle cx="26.5" cy="26" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="37.5" cy="26" r="1.1" fill="currentColor" stroke="none" />
      <path d="M27.5 33.5 Q32 36.5 36.5 33.5" />
      <circle cx="20.5" cy="33" r="1.5" fill="currentColor" stroke="none" />
      <path d="M25 44 Q32 47.5 39 44" />
    </Fragment>
  );
}

function Child() {
  return (
    <Fragment>
      <path d="M15 56 C19 47 25 44 32 44 C39 44 45 47 49 56" />
      <circle cx="32" cy="29" r="10.5" />
      <path d="M22 26 Q24 19 32 19 Q40 19 42 26" />
      <circle cx="17.5" cy="30" r="4.5" />
      <circle cx="46.5" cy="30" r="4.5" />
      <circle cx="28" cy="28" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="36" cy="28" r="1.1" fill="currentColor" stroke="none" />
      <path d="M27 33 Q32 38 37 33" />
    </Fragment>
  );
}

export { Portrait };
