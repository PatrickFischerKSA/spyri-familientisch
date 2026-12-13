import { useRef, useEffect, Fragment } from "react";

function ScrollFamily() {
  const familyRef = useRef(null);
  useEffect(() => {
    const family = familyRef.current;
    if (!family) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let timeout;
    let lastY = window.scrollY;
    const updatePosition = () => {
      frame = 0;
      const scrollRange =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollRange > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollRange))
          : 0;
      const top = Math.min(100, window.innerHeight * 0.2);
      const travel = Math.max(
        0,
        window.innerHeight - top - family.offsetHeight - 24,
      );
      family.style.transform = `translateY(${top + progress * travel}px)`;
    };
    const onScroll = () => {
      schedule();
      if (window.scrollY !== lastY && !reducedMotion.matches) {
        family.dataset.walking = "true";
        clearTimeout(timeout);
        timeout = setTimeout(stopWalking, 160);
      }
      lastY = window.scrollY;
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(updatePosition);
    };
    const stopWalking = () => {
      family.dataset.walking = "false";
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    updatePosition();
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", stopWalking);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", stopWalking);
    };
  }, []);
  return (
    <div
      ref={familyRef}
      className="scroll-family"
      aria-hidden="true"
      data-walking="false"
    >
      <svg
        viewBox="0 0 60 292"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {["grossmutter", "vater", "mutter", "kind"].map((person, index) => (
          <g
            key={person}
            data-person={person}
            className={`walking-person walking-${person}`}
            transform={`translate(0 ${index * 68})`}
          >
            <g className="family-foot family-foot-left">
              <path d="M24 39 L24 53 Q24 58 20 58" />
            </g>
            <g className="family-foot family-foot-right">
              <path d="M36 39 L36 53 Q36 58 40 58" />
            </g>
            <path
              d="M19 23 Q30 16 41 23 L43 40 Q30 47 17 40 Z"
              className="family-outfit"
            />
            <g className="family-arm family-foot-left">
              <path d="M19 25 L12 35 L12 44" />
            </g>
            <g className="family-arm family-foot-right">
              <path d="M41 25 L48 35 L48 44" />
            </g>
            {person === "grossmutter" && (
              <circle cx="30" cy="10" r="5" className="family-head" />
            )}
            {person === "kind" && (
              <Fragment>
                <circle cx="18" cy="22" r="4" className="family-head" />
                <circle cx="42" cy="22" r="4" className="family-head" />
              </Fragment>
            )}
            <circle cx="30" cy="22" r="11" className="family-head" />
            <path d="M20 18 Q30 11 40 18 M28 32 L30 36 L32 32" />
            {person === "grossmutter" ? (
              <Fragment>
                <circle cx="25" cy="28" r="3.5" />
                <circle cx="35" cy="28" r="3.5" />
                <path d="M29 28 L31 28 M48 42 Q54 38 54 45 L54 59" />
              </Fragment>
            ) : (
              <path d="M25 28 L26 28 M34 28 L35 28" />
            )}
            {person === "vater" && <path d="M26 31 Q30 29 34 31" />}
            {person === "mutter" && (
              <path d="M19 21 Q15 33 21 36 M41 21 Q45 33 39 36" />
            )}
          </g>
        ))}
        <path
          d="M30 277 L30 287 M25 282 L30 287 L35 282"
          className="family-direction"
        />
      </svg>
    </div>
  );
}

export { ScrollFamily };
