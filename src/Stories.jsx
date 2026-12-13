import { SectionHeading } from "./Shared.jsx";
import { stories, illustrations } from "./content.js";
import { useState } from "react";
const formatNumber = (index) => String(index + 1).padStart(2, "0");

function Stories() {
  const [openId, setOpenId] = useState(null);
  return (
    <section className="py-14">
      <SectionHeading
        n="II"
        title="Drei Geschichten"
        hint="eine Geschichte nach der anderen öffnen"
      />
      <ol className="border-t border-foreground/20">
        {stories.map((story, index) => {
          const expanded = openId === story.id;
          return (
            <li
              key={story.id}
              className="book-row border-b border-foreground/20"
            >
              <button
                type="button"
                onClick={() => setOpenId(expanded ? null : story.id)}
                aria-expanded={expanded}
                className="flex w-full items-center gap-3 py-4 text-left sm:gap-4"
              >
                <span className="smallcaps w-6 shrink-0 text-primary">
                  {formatNumber(index)}
                </span>
                {illustrations[story.id] && (
                  <img
                    src={illustrations[story.id]?.url}
                    alt=""
                    width={1536}
                    height={1024}
                    loading="lazy"
                    className="h-16 w-20 shrink-0 object-cover sm:w-28"
                  />
                )}
                <span className="font-display text-xl italic leading-snug sm:text-2xl">
                  {story.title}
                </span>
                <span className="ml-auto shrink-0 font-mono text-xs text-primary">
                  <span className="hidden sm:inline">
                    {story.year}
                    {" · "}
                  </span>
                  {expanded ? "−" : "+"}
                </span>
              </button>
              {expanded && (
                <div className="answer-arrival pb-6 pl-10 pr-2">
                  <p className="max-w-prose leading-relaxed">{story.summary}</p>
                  <p className="mt-4 border-l-2 border-primary pl-4 font-display text-lg italic text-foreground/85">
                    {story.quote}
                  </p>
                  <p className="smallcaps mt-4 text-muted-foreground">
                    {story.family}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export { Stories };
