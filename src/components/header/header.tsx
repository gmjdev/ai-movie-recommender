"use client";

import { logger } from "@/lib/app-util";
import { LOGIN_PAGE } from "@/lib/constants";
import { SignedIn, UserButton, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

const log = logger.child({ module: "Header" });

export default function Header() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useUser();

  const handleActionMenu = (selectedMenu: string) => {
    if (selectedMenu === "signout") {
      // logout();
      log.debug("Logout success");
      router.replace(LOGIN_PAGE);
    }
  };

  return (
    <>
      <header className="px-5 py-3 bg-gray-700">
        <div className="flex flex-row">
          <div className="flex-2 h-10"></div>
          {isSignedIn && isLoaded && (
            <div className="justify-end items-end justify-items-end border-0 border-red-500 flex-1">
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
