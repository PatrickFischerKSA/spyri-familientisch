import { classes, CheckMark, CrossMark, SectionHeading } from "./Shared.jsx";
import { stories, questions } from "./content.js";
import { useState } from "react";

function isCorrect(question, choice) {
  return question.answer === choice;
}

function Quiz() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const finished = index >= questions.length;
  const question = questions[index] ?? questions[0];
  function answer(id) {
    if (choice) return;
    setChoice(id);
    if (isCorrect(question, id)) setScore((previous) => previous + 1);
  }
  function next() {
    setChoice(null);
    setIndex((previous) => previous + 1);
  }
  function restart() {
    setIndex(0);
    setChoice(null);
    setScore(0);
  }
  return (
    <section className="border-y border-honey/25 bg-honey-soft/60 px-5 py-10 sm:px-7">
      <SectionHeading
        n="V"
        title="Teste dein Wissen"
        hint="zu welcher Geschichte gehört das?"
      />
      {finished ? (
        <div className="border-t border-foreground/20 pt-6">
          <p className="font-display text-3xl">
            {score}
            {" von "}
            {questions.length}
            {" richtig"}
          </p>
          <button
            type="button"
            onClick={restart}
            className="smallcaps ink-underline mt-4 text-muted-foreground transition-colors hover:text-primary"
          >
            nochmals
          </button>
        </div>
      ) : (
        <div key={index} className="answer-arrival">
          <p className="smallcaps text-muted-foreground">
            {"Frage "}
            {index + 1}
            {" von "}
            {questions.length}
          </p>
          <blockquote className="mt-2 font-display text-2xl italic leading-snug sm:text-3xl">
            {"»"}
            {question.quote}
            {"«"}
          </blockquote>
          <ol className="mt-6 border-y border-foreground/20">
            {stories.map((story, position) => {
              const correct = !!choice && story.id === question.answer;
              const incorrect = choice === story.id && !correct;
              return (
                <li
                  key={story.id}
                  className="border-b border-foreground/15 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => answer(story.id)}
                    disabled={!!choice}
                    className={classes(
                      "flex w-full items-baseline gap-3 py-3 text-left",
                      !choice && "hover:bg-secondary/60",
                    )}
                  >
                    <span className="smallcaps w-4 shrink-0 text-muted-foreground">
                      {"abc"[position]}
                    </span>
                    <span
                      className={classes(
                        "font-display text-lg leading-snug",
                        correct && "font-semibold text-primary",
                        incorrect && "text-muted-foreground line-through",
                      )}
                    >
                      {story.title}
                    </span>
                    {correct && (
                      <CheckMark className="ml-auto size-4 shrink-0 text-primary" />
                    )}
                    {incorrect && (
                      <CrossMark className="ml-auto size-4 shrink-0 text-destructive" />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          {choice && (
            <button
              type="button"
              onClick={next}
              className="smallcaps ink-underline mt-5 text-primary"
            >
              weiter
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export { Quiz };
