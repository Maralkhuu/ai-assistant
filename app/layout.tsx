import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { AppHeader, SignInWelcome } from "./_components";
import { WorkspaceProvider } from "@/app/_components/workspace/WorkspaceProvider";

export const metadata: Metadata = {
  title: "AI Assistant",
  description: "Chat with your AI assistant and generate images.",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const { userId } = await auth();

  return (
    <html lang="en">
      <body className="bg-[#091414] font-sans text-zinc-100 antialiased scheme-dark">
        <ClerkProvider>
          {userId ? (
            <WorkspaceProvider>
              <div>
                <AppHeader />
                {children}
              </div>
            </WorkspaceProvider>
          ) : (
            <SignInWelcome />
          )}
        </ClerkProvider>
      </body>
    </html>
  );
};

export default RootLayout;
