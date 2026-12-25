"use client";

import { LoaderCircle, Orbit } from "lucide-react";
import { UIMessage } from "@ai-sdk/react";
import { useEffect, useRef } from "react";

type ThreadProps = {
  turns: UIMessage[];
  pending: boolean;
};

export const Thread = ({ turns, pending }: ThreadProps) => {
  const tail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    tail.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [turns, pending]);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-10 px-5 py-8 sm:px-8 sm:py-10">
      {turns.map((turn, index) => {
        const text = turn.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join("");

        if (turn.role === "user") {
          return (
            <article key={turn.id} className="flex justify-end">
              <p className="max-w-[90%] rounded-3xl rounded-br-md bg-teal-900/50 px-5 py-3.5 leading-7 whitespace-pre-wrap">
                {text}
              </p>
            </article>
          );
        }

        if (turn.role === "assistant") {
          return (
            <article key={turn.id} className="flex gap-3 sm:gap-4">
              <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-teal-300/20 bg-teal-300/10">
                <Orbit className="size-5 text-teal-300" strokeWidth={2} />
              </div>

              <div className="min-w-0 flex-1 pt-1">
                <p className="mb-2 text-sm font-medium text-zinc-300">
                  AI assistant
                </p>

                <div className="flex items-center gap-2 leading-7 whitespace-pre-wrap text-zinc-300">
                  <span>{text}</span>

                  {pending && index === turns.length - 1 && (
                    <LoaderCircle
                      className="shrink-0 motion-safe:animate-spin text-zinc-400"
                      size={15}
                      aria-label="Generating"
                    />
                  )}
                </div>
              </div>
            </article>
          );
        }

        return null;
      })}

      <div ref={tail} />
    </div>
  );
};
