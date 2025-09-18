"use client";
import { logout } from "@/lib/actions/auth";

export const SignOutButton = () => {
  return (
    <button onClick={() => logout()} className="p-4 border border-white">
      Logout
    </button>
  );
};
