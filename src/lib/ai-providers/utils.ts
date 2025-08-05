import { UIMessage } from "ai";

export const isAssistantMessage = (message: UIMessage) => {
  return message.role === "assistant";
};
