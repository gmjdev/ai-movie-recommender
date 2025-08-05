import { logger } from "@/lib/app-util";
import { queryData } from "@/lib/chromadb/chroma-client";
import { createAIFunction } from "@agentic/core";
import { z } from "zod";

const log = logger.child({ module: "KnowledgeQueryClient" });

export const KnowledgeQuerySchema = z.object({
  question: z.string().describe("the users question"),
});

export const KnowledgeQueryOuputSchema = z.object({
  answer: z.string().describe("answer"),
});

export const KnowledgeQAContextSchema = z.object({
  content: z
    .string()
    .describe("the content or resource to add to the knowledge base"),
});

export type KnowledgeQAContext = z.infer<typeof KnowledgeQAContextSchema>;
export type KnowledgeQuery = z.infer<typeof KnowledgeQuerySchema>;
export type KnowledgeQueryOutput = z.infer<typeof KnowledgeQueryOuputSchema>;

export const kbQuerySearchFunction = createAIFunction({
  // Human-readable name for the tool
  name: "getInformation",
  // Description that the LLM will see and use to decide when to call this tool.
  // Make it clear and concise for effective function calling.
  description: "get information from your knowledge base to answer questions.",
  // Input schema for the tool (using Zod for validation)
  inputSchema: KnowledgeQuerySchema,
  /**
   * The core logic of the tool. This function will be executed when the LLM decides to call this tool.
   * @param params The input parameters, validated against GetCurrentTimeInputSchema.
   * @returns An object conforming to GetCurrentTimeOutputSchema.
   */
  execute: async (params: KnowledgeQuery) => {
    // For this simple tool, we don't need input parameters
    return await queryData("SpringTest.pdf", params.question);
  },
});

export const addResourceToKb = createAIFunction({
  // Human-readable name for the tool
  name: "getInformation",
  // Description that the LLM will see and use to decide when to call this tool.
  // Make it clear and concise for effective function calling.
  description: `add a resource to your knowledge base.
          If the user provides a random piece of knowledge unprompted, use this tool without asking for confirmation.`,
  // Input schema for the tool (using Zod for validation)
  inputSchema: KnowledgeQAContextSchema,
  /**
   * The core logic of the tool. This function will be executed when the LLM decides to call this tool.
   * @param params The input parameters, validated against GetCurrentTimeInputSchema.
   * @returns An object conforming to GetCurrentTimeOutputSchema.
   */
  execute: async (params: KnowledgeQAContext) => {
    // For this simple tool, we don't need input parameters
    log.debug(params, "addResourceToKb -----------");
    const now = new Date();
    const currentTimeUTC = now.toISOString(); // Get time in ISO 8601 UTC format
    log.debug(`Current time generated: ${currentTimeUTC}`);
    return currentTimeUTC;
  },
});
