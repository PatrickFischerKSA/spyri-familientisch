import { classes, CheckMark, Ornament } from "./Shared.jsx";
import { people } from "./people.js";
import { Portrait } from "./Portrait.jsx";
import { Food, Candle } from "./Food.jsx";
import { useState } from "react";

function allVisited(visited) {
  return people.every((person) => visited.has(person.id));
}
const seatPositions = {
  top: "left-1/2 top-0 -translate-x-1/2 flex-col-reverse",
  bottom: "left-1/2 bottom-0 -translate-x-1/2",
  left: "left-0 top-1/2 -translate-y-1/2",
  right: "right-0 top-1/2 -translate-y-1/2",
};
const platePositions = {
  top: "left-1/2 top-[25%]",
  bottom: "left-1/2 top-[75%]",
  left: "left-[25%] top-1/2",
  right: "left-[75%] top-1/2",
};
const plateAngles = {
  top: "rotate-180",
  bottom: "",
  left: "rotate-90",
  right: "-rotate-90",
};
const foodAngles = {
  top: "-rotate-180",
  bottom: "",
  left: "-rotate-90",
  right: "rotate-90",
};
const drinkColors = {
  tea: "bg-drink-tea",
  wine: "bg-drink-wine",
  water: "bg-drink-water",
  juice: "bg-drink-juice",
};

function FamilyTable() {
  const [selectedId, setSelectedId] = useState(null);
  const [visited, setVisited] = useState(new Set());
  const selected = people.find((person) => person.id === selectedId) ?? null;
  const complete = allVisited(visited);
  function selectPerson(id) {
    setSelectedId(id);
    setVisited((previous) => new Set(previous).add(id));
  }
  function resetTable() {
    setSelectedId(null);
    setVisited(new Set());
  }
  return (
    <div className="flex w-full flex-col items-center gap-10">
      <div className="relative aspect-[4/5] w-full max-w-[640px] sm:aspect-[5/4]">
        <div className="table-wood @container absolute inset-[18%] rounded-[50%]">
          <div className="absolute inset-x-[22%] inset-y-[12%] rounded-[40%] bg-cloth/70" />
          <div
            aria-hidden={true}
            className="absolute inset-x-[10%] top-[38%] h-px bg-wood-dark/35"
          />
          <div
            aria-hidden={true}
            className="absolute inset-x-[8%] top-[62%] h-px bg-wood-dark/35"
          />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Candle className="w-12 sm:w-14" />
          </div>
          {people.map((person) => (
            <PlaceSetting
              key={person.id}
              person={person}
              selected={selectedId === person.id}
            />
          ))}
        </div>
        {people.map((person) => {
          const active = selectedId === person.id;
          const visitedSeat = visited.has(person.id);
          return (
            <button
              key={person.id}
              type="button"
              onClick={() => selectPerson(person.id)}
              aria-pressed={active}
              className={classes(
                "group absolute flex w-[24%] flex-col items-center gap-2 focus-visible:outline-none",
                seatPositions[person.seat],
              )}
            >
              <span
                className={classes(
                  "relative flex aspect-square w-full max-w-24 items-center justify-center rounded-full border bg-card/70 p-[11%] shadow-seat transition-all duration-300",
                  "group-hover:-translate-y-0.5 group-focus-visible:ring-2 group-focus-visible:ring-primary/50",
                  active
                    ? "border-primary bg-honey-soft ring-4 ring-honey/20"
                    : "border-foreground/25",
                )}
              >
                <Portrait
                  id={person.id}
                  className="h-full w-full text-foreground"
                />
                {visitedSeat && (
                  <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <CheckMark className="size-3" />
                  </span>
                )}
              </span>
              <span
                className={classes(
                  "smallcaps transition-colors",
                  active ? "text-primary" : "text-foreground/70",
                )}
              >
                {person.name}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
        {people.map((person) => (
          <span
            key={person.id}
            className={classes(
              "smallcaps",
              visited.has(person.id)
                ? "ink-underline decoration-primary text-foreground"
                : "text-muted-foreground/60",
            )}
          >
            {person.name}
          </span>
        ))}
      </div>
      <div className="w-full max-w-3xl" aria-live="polite">
        {selected ? (
          <article key={selected.id} className="answer-arrival w-full">
            <div className="border-t border-foreground/25 pt-6">
              <h3 className="font-display text-3xl">{selected.name}</h3>
              <div className="mt-5 grid gap-8 sm:grid-cols-2 sm:gap-12">
                <section>
                  <h4 className="smallcaps text-teach">
                    {"Was lehrt "}
                    {personLabel(selected)}
                  </h4>
                  <ul className="mt-3 space-y-1.5 leading-snug">
                    {selected.teaches.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-teach">–</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h4 className="smallcaps text-learn">
                    {"Was lernt "}
                    {personLabel(selected)}
                  </h4>
                  <ul className="mt-3 space-y-1.5 leading-snug">
                    {selected.learns.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-learn">–</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </article>
        ) : (
          <p className="border-t border-foreground/25 pt-6 font-display text-lg italic text-muted-foreground">
            Noch hat niemand am Tisch etwas gesagt.
          </p>
        )}
      </div>
      {complete && (
        <section className="animate-in fade-in w-full max-w-3xl text-center">
          <div
            aria-hidden={true}
            className="mb-8 h-1 w-full border-y border-foreground/20"
          />
          <Ornament className="mx-auto mb-5 w-12 text-primary" />
          <p className="font-display text-2xl italic leading-snug sm:text-3xl">
            Lernen verläuft in einer Familie nicht nur von oben nach unten. Auch
            Kinder beeinflussen Erwachsene.
          </p>
          <button
            type="button"
            onClick={resetTable}
            className="smallcaps ink-underline mt-7 text-muted-foreground transition-colors hover:text-primary"
          >
            von vorne beginnen
          </button>
        </section>
      )}
    </div>
  );
}

function PlaceSetting({ person, selected }) {
  return (
    <div
      aria-hidden={true}
      className={classes(
        "@container absolute aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2",
        platePositions[person.seat],
        plateAngles[person.seat],
      )}
    >
      <div
        className={classes(
          "absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300",
          selected && "scale-110",
        )}
      >
        <div className="absolute inset-0 rounded-full border-4 border-cloth bg-plate shadow-seat" />
        <Food
          id={person.id}
          className={classes("absolute inset-[12%]", foodAngles[person.seat])}
        />
      </div>
      <div className="absolute left-[10%] top-1/2 flex h-[50%] w-[11%] -translate-y-1/2 flex-col items-center">
        <div className="flex h-[24%] w-full justify-between">
          <span className="w-[3px] rounded-full bg-silver" />
          <span className="w-[3px] rounded-full bg-silver" />
          <span className="w-[3px] rounded-full bg-silver" />
        </div>
        <span className="h-[10%] w-[40%] bg-silver" />
        <span className="h-[66%] w-[30%] rounded-full bg-silver" />
      </div>
      <div className="absolute left-[80%] top-1/2 flex h-[50%] w-[7%] -translate-y-1/2 flex-col items-center">
        <span className="h-[44%] w-[70%] rounded-t-full bg-silver" />
        <span className="h-[56%] w-[45%] rounded-full bg-silver-dark" />
      </div>
      <div className="absolute left-[90%] top-1/2 flex h-[50%] w-[8%] -translate-y-1/2 flex-col items-center">
        <span className="h-[26%] w-full rounded-full bg-silver" />
        <span className="h-[74%] w-[40%] rounded-full bg-silver" />
      </div>
      <div className="absolute left-[76%] top-[11%] aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground/30 bg-white/40 shadow-seat">
        <span
          className={classes(
            "absolute inset-[16%] rounded-full",
            drinkColors[person.drink],
          )}
        />
        <span className="absolute left-[26%] top-[20%] h-[20%] w-[22%] rounded-full bg-white/50" />
      </div>
    </div>
  );
}

function personLabel(person) {
  return person.id === "kind"
    ? "das Kind"
    : person.id === "vater"
      ? "der Vater"
      : `die ${person.name}`;
}

export { FamilyTable };
