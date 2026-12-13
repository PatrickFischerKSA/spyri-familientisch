import { Fragment } from "react";

function Food({ id, className }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden={true}
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {id === "grossmutter" && <Soup />}
      {id === "vater" && <Chicken />}
      {id === "mutter" && <Salad />}
      {id === "kind" && <Pasta />}
    </svg>
  );
}

function Soup() {
  return (
    <Fragment>
      <path d="M12 31 A20 13 0 0 1 52 31 Z" fill="var(--food-bowl)" />
      <ellipse cx="32" cy="31" rx="20" ry="5" fill="var(--food-broth)" />
      <path d="M12 31 A20 13 0 0 1 52 31" fill="none" />
      <path
        d="M26 22 c-3 -3 3 -5 0 -9"
        fill="none"
        strokeWidth={1.7}
        opacity={0.5}
      />
      <path
        d="M37 22 c-3 -3 3 -5 0 -9"
        fill="none"
        strokeWidth={1.7}
        opacity={0.5}
      />
    </Fragment>
  );
}

function Chicken() {
  return (
    <Fragment>
      <path d="M40 27 L48 17" strokeWidth={5} />
      <circle cx="50" cy="14" r="4.5" fill="var(--food-bone)" />
      <circle cx="44" cy="10.5" r="4" fill="var(--food-bone)" />
      <ellipse
        cx="29"
        cy="37"
        rx="15"
        ry="12"
        transform="rotate(-18 29 37)"
        fill="var(--food-meat)"
      />
      <path
        d="M22 33 q6 -3 12 -1"
        fill="none"
        strokeWidth={1.6}
        opacity={0.45}
      />
    </Fragment>
  );
}

function Salad() {
  return (
    <Fragment>
      <path d="M13 33 A19 12 0 0 1 51 33 Z" fill="var(--food-bowl)" />
      <ellipse cx="32" cy="33" rx="19" ry="4" fill="var(--food-bowl)" />
      <path
        d="M20 30 q3 -11 13 -9 q-2 9 -13 9 Z"
        fill="var(--food-leaf)"
        strokeWidth={1.8}
      />
      <path
        d="M31 27 q6 -9 13 -3 q-5 8 -13 3 Z"
        fill="var(--food-leaf-dark)"
        strokeWidth={1.8}
      />
      <circle
        cx="26"
        cy="29.5"
        r="3.4"
        fill="var(--food-tomato)"
        strokeWidth={1.6}
      />
      <path d="M13 33 A19 12 0 0 1 51 33" fill="none" />
    </Fragment>
  );
}

function Pasta() {
  return (
    <Fragment>
      <ellipse cx="32" cy="34" rx="19" ry="11" fill="var(--food-pasta)" />
      <path
        d="M17 32 q7 -7 15 -2 q7 4 13 -3"
        fill="none"
        strokeWidth={1.6}
        opacity={0.5}
      />
      <path
        d="M18 38 q8 -6 14 -1 q6 4 12 -2"
        fill="none"
        strokeWidth={1.6}
        opacity={0.5}
      />
      <ellipse
        cx="32"
        cy="29"
        rx="9"
        ry="5"
        fill="var(--food-sauce)"
        strokeWidth={1.8}
      />
    </Fragment>
  );
}

function Candle({ className }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden={true}
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 45 h20" fill="none" />
      <rect x="27" y="28" width="10" height="17" rx="2" fill="var(--wax)" />
      <path
        className="animate-flicker"
        d="M32 25 c-5 -5 -4 -9 0 -13 c4 4 5 8 0 13 Z"
        fill="var(--flame)"
        strokeWidth={1.6}
      />
    </svg>
  );
}

export { Food, Candle };
