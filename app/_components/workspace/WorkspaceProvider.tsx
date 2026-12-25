"use client";

import { useChat } from "@ai-sdk/react";
import { generateAssistantImage } from "@/app/actions";
import { usePathname } from "next/navigation";
import { createContext, PropsWithChildren, useContext, useState } from "react";
import { chatTransport } from "@/lib/server-chat-transport";
import { getChatTurns } from "@/lib/chat-messages";

const WorkspaceContext = createContext<Workspace | null>(null);

export const useWorkspaceContext = () => {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error(
      "useWorkspaceContext must be used inside WorkspaceProvider",
    );
  }
  return context;
};

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";

  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [image, setImage] = useState<GenerateImage | null>(null);
  const [error, setError] = useState<Error | undefined>();

  const { messages, sendMessage, status } = useChat({
    transport: chatTransport,
  });

  const isChatBusy = status === "submitted" || status === "streaming";
  const pending = isImagePage ? isGeneratingImage : isChatBusy;

  const turns = getChatTurns(messages);

  const send = async (rawPrompt: string): Promise<boolean> => {
    const prompt = rawPrompt.trim();
    try {
      if (isImagePage) {
        setIsGeneratingImage(true);
        const generatedImage = await generateAssistantImage(prompt);
        setIsGeneratingImage(false);
        setImage(generatedImage);
        return true;
      } else {
        console.log("chat");
        return true;
      }
    } catch {
      return false;
    }
  };

  const workspace: Workspace = {
    turns,
    pending,
    image,
    error,
    send,
  };

  return (
    <WorkspaceContext.Provider
      value={{
        error,
        image,
        turns: [],
        pending: isGeneratingImage,
        send,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};
