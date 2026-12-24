"use client";

import { PromptInput } from "../_components";
import { ImagePageContent } from "./_components/ImagePageContent";
import { useWorkspaceContext } from "@/app/_components/workspace/WorkspaceProvider";

const Page = () => {
  const { send } = useWorkspaceContext();

  return (
    <ImagePageContent>
      <PromptInput mode="image" onSend={send} />
    </ImagePageContent>
  );
};

export default Page;