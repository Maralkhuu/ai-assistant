import { Orbit } from "lucide-react";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

export const SignInWelcome = () => (
  <main className="grid min-h-dvh place-items-center bg-[#091414] px-6 text-center">
    <section className="max-w-md">
      <div className="mb-6 flex justify-center">
        <Orbit className="size-6 shrink-0 text-teal-300" strokeWidth={2} />
      </div>

      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Welcome to AI Assistant</h1>
      <p className="mt-4 leading-7 text-zinc-300">Sign in to chat with your AI assistant and create images.</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <SignInButton>
          <button className="w-25 h-12 rounded-xl bg-[#99F6E4] text-[#042F2E]">Sign In</button>
        </SignInButton>
        <SignUpButton>
          <button className="w-37.75 h-12 rounded-2xl text-[#99F6E4]">Create account</button>
        </SignUpButton>
      </div>
    </section>
  </main>
);
