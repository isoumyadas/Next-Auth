import Image from "next/image";
import { auth } from "../auth";

export default async function UserInfo() {
  const session = await auth();

  return (
    <>
      <div className="flex gap-5 p-5 bg-amber-200 text-black font-extrabold">
        {session?.user?.image && (
          <Image
            src={session?.user?.image}
            alt="user-image"
            height={30}
            width={30}
            style={{ borderRadius: "50%" }}
          />
        )}
        <h1>Welcome, {session?.user?.name}</h1>
      </div>
      <div className="font-extrabold bg-gray-300 text-black">
        <p>Email: {session?.user?.email} </p>
        <p>Name: {session?.user?.name}</p>
      </div>
    </>
  );
}
