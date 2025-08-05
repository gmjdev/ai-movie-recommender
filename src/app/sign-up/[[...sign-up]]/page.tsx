import { DEFAULT_LANDING_PAGE } from "@/lib/constants";
import { SignUp } from "@clerk/nextjs";
import { currentUser, User } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function SignUpPage() {
  const user: User | null = await currentUser();
  const isLoggedIn = !!user;
  if (isLoggedIn) {
    redirect(DEFAULT_LANDING_PAGE);
  }

  return (
    <div className="flex mx-auto justify-center items-center mt-10 sign-in-wrapper">
      <SignUp />
    </div>
  );
}
