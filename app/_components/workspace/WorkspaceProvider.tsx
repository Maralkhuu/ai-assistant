"use client";

import { generateAssistantImage } from "@/app/actions";
import { usePathname } from "next/navigation";
import { createContext, PropsWithChildren, useContext, useState } from "react";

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

  const send = async (prompt: string) => {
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

  return (
    <WorkspaceContext.Provider
      value={{
        error: "",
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
