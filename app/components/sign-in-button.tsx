"use client";
import { login } from "@/lib/actions/auth";

export const SignInButton = () => {
  return (
    <button onClick={() => login()} className="p-4 border border-white">
      Sign In with GITHUB
    </button>
  );
};
