import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { auth } from "./app/auth";

const protectedRoutes = ["/user-info"];

// this will run before on every route.
export default async function middleware(request: NextRequest) {
  const session = await auth();

  const { pathname } = request.nextUrl;
  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // redirect to signIn page
  if (isProtected && !session) {
    return NextResponse.redirect(new URL("/api/auth/signin", request.url));
  }

  // Continue forward go to that route

  return NextResponse.next();
}
