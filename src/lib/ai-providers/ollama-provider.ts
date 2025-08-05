import { OllamaEmbeddingFunction } from "@chroma-core/ollama";
import { createOllama, ollama as ollamaProvider } from "ollama-ai-provider";

export const ollama = createOllama({
  baseURL: "http://localhost:11434/api",
});

export const ollamaEmbedding = new OllamaEmbeddingFunction({
  url: "http://127.0.0.1:11434/",
  model: "nomic-embed-text",
});

export const ollamembeddingModel = ollamaProvider.embedding("nomic-embed-text");
