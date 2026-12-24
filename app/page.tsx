"use client";

import { useWorkspaceContext } from "@/app/_components/workspace/WorkspaceProvider";
import { PromptInput, Welcome } from "./_components";

const Page = () => {
  const { send } = useWorkspaceContext();

  return (
    <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#091414]">
      <Welcome>
        <PromptInput mode="chat" onSend={send} />
      </Welcome>
    </main>
  );
};

export default Page;