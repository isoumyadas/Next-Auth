"use server";

import { signIn, signOut } from "@/app/auth";

export const login = async () => {
  const res = await signIn("github", { redirectTo: "/" });
  return res;
};
export const logout = async () => {
  const res = await signOut({ redirectTo: "/" });
  return res;
};
