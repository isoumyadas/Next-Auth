"use server";

import { SignInButton } from "./components/sign-in-button";
import { auth } from "./auth";
import Link from "next/link";
import { SignOutButton } from "./components/sign-out-button";

export default async function Home() {
  const session = await auth();

  if (session?.user) {
    return (
      <div className="flex gap-9">
        <Link href="/user-info">User Info</Link>
        <SignOutButton />
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center">
      <h1>AUTHENTICATION</h1>
      <p>You are not signed in</p>

      <SignInButton />
    </div>
  );
}
