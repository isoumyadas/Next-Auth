// All next auth configuration

import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { PrismaClient } from "@prisma/client";
import { PrismaAdapter } from "@auth/prisma-adapter";

const prisma = new PrismaClient();

export const { auth, handlers, signIn, signOut } = NextAuth({
  // List of authentication providers for signing in (e.g. Google, Facebook, Twitter, GitHub, Email, etc) in any order. This can be one of the built-in providers or an object with a custom provider.
  providers: [GitHub],

  //connect the adapter
  adapter: PrismaAdapter(prisma),
});
