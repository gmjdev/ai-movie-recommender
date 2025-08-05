import { ollama } from "@/lib/ai-providers/ollama-provider";
import { kbQuerySearchFunction } from "@/lib/ai-tools/knowledge-tool";
import { logger } from "@/lib/app-util";
import { createAISDKTools } from "@agentic/ai-sdk";
import {
  createDataStreamResponse,
  extractReasoningMiddleware,
  streamText,
  wrapLanguageModel,
} from "ai";

export const maxDuration = 360;

const log = logger.child({ module: "ChatRoute" });

// const weather = new WeatherClient();
const tools = createAISDKTools(kbQuerySearchFunction);

export async function POST(req: Request) {
  const { messages } = await req.json();

  const enhancedModel = wrapLanguageModel({
    model: ollama("qwen3:1.7b", {
      simulateStreaming: true,
    }),
    middleware: extractReasoningMiddleware({ tagName: "think" }),
  });

  return createDataStreamResponse({
    execute: (dataStream) => {
      const result = streamText({
        model: enhancedModel,
        system: `You are a helpful assistant. Check your knowledge base before answering any questions. Only respond to questions using information from tool calls. 
        if no relevant information is found in the tool calls, respond, "Sorry, I don't know."`,
        messages,
        maxSteps: 4,
        tools,
        onError({ error }) {
          log.error(error);
        },
        onStepFinish(_) {
          log.debug(`onStepFinish`);
        },
      });
      return result.mergeIntoDataStream(dataStream);
    },
    onError: (error) => {
      // Error messages are masked by default for security reasons.
      // If you want to expose the error message to the client, you can do so here:
      return error instanceof Error ? error.message : String(error);
    },
  });
}
