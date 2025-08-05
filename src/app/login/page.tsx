import { Login } from "@/components/user/login/login";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

export const LoginPage = async () => {
  return (
    <>
      <div className="mx-auto w-full">
        <Login />
      </div>
    </>
  );
};

export default LoginPage;
