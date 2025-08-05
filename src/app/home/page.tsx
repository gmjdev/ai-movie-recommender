import { ChatUi } from "@/components/chat-ui/ai-chat-ui";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
};

export const HomePage = () => {
  return (
    <>
      <div className="mx-auto w-full">
        <ChatUi />
      </div>
    </>
  );
};

export default HomePage;
