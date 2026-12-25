"use client";

import { Welcome } from "./Welcome";
import { Thread } from "./Thread";
import type { PropsWithChildren } from "react";
import { useWorkspaceContext } from "../workspace/WorkspaceProvider";

export const ChatPageContent = ({ children }: PropsWithChildren) => {
  const { turns, pending } = useWorkspaceContext();

  const hasMessages = turns.length > 0 || pending;

  return (
    <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col bg-[#091414]">
      <div className="min-h-0 flex-1 overflow-y-auto">
        {hasMessages ? (
          <Thread turns={turns} pending={pending} />
        ) : (
          <Welcome>{children}</Welcome>
        )}
      </div>

      {hasMessages && children}
    </main>
  );
};
