"use client";

import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import {
  Image as ImageIcon,
  MessageSquare,
  Send,
  LoaderCircle,
} from "lucide-react";

type PromptInputProps = {
  mode: "chat" | "image";
  onSend: (message: string) => Promise<boolean>;
  pending?: boolean;
};

export const PromptInput = ({
  mode,
  onSend,
  pending = false,
}: PromptInputProps) => {
  const [prompt, setPrompt] = useState("");

  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;

  const handleSend = async () => {
    const message = prompt.trim();

    if (!message || pending) return;

    const success = await onSend(message);

    if (success) {
      setPrompt("");
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
        <label className="sr-only" htmlFor={`${mode}-draft`}>
          {mode === "image" ? "Image description" : "Message draft"}
        </label>

        <Textarea
          id={`${mode}-draft`}
          className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
          placeholder={
            mode === "image" ? "Describe an image…" : "Write a message…"
          }
          value={prompt}
          maxLength={8000}
          disabled={pending}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void handleSend();
            }
          }}
        />

        <div className="flex items-center justify-between gap-2 px-1 pt-2 text-xs text-zinc-400">
          <div className="flex gap-2">
            <ModeIcon className="shrink-0 text-teal-300" size={16} />

            <span>
              {pending
                ? mode === "image"
                  ? "Generating image..."
                  : "AI is thinking..."
                : mode === "image"
                  ? "Image generation"
                  : "AI Chat"}
            </span>
          </div>

          <button
            type="button"
            disabled={!prompt.trim() || pending}
            className="flex items-center justify-center gap-2 rounded-xl bg-sidebar-ring px-4 py-2 font-semibold text-[#042F2E] disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => void handleSend()}
          >
            {pending ? (
              <LoaderCircle size={14} className="animate-spin" />
            ) : (
              <Send size={12} />
            )}

            {pending ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
};
