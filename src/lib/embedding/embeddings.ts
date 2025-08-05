/* eslint-disable @typescript-eslint/no-explicit-any */
export type ContentData = {
  content: string;
  meta: Record<string, any>;
};

export type VectorData = {
  content: string;
  meta: Record<string, any>;
  embeddingModel: any;
};

export type BulkVectorData = {
  name?: string | undefined | null;
  contents: ContentData[];
  embeddingModel?: any;
  embeddingFunc?: any;
};
