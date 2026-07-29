"use client";

import { SignInButton, SignUpButton } from "@clerk/nextjs";

export default function AuthCtas() {
  return (
    <div className="flex justify-center gap-4">
      <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
        <button className="rounded-md bg-emerald-600 px-6 py-3 text-white">
          Sign up
        </button>
      </SignUpButton>
      <SignInButton mode="modal" forceRedirectUrl="/dashboard">
        <button className="rounded-md border border-slate-200 px-6 py-3">
          Sign in
        </button>
      </SignInButton>
    </div>
  );
}