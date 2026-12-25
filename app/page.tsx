"use client";

import { ChatPageContent } from "./_components/chat/ChatPageContent"; 
import { PromptInput } from "./_components"; 
import { useWorkspaceContext } from "./_components/workspace/WorkspaceProvider"; 

export default function ChatPage() {
  const { send, pending } = useWorkspaceContext();

  return (
    <ChatPageContent>
      <PromptInput mode="chat" onSend={send} pending={pending} />
    </ChatPageContent>
  );
}
