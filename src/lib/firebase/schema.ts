import { z } from "zod";

export const LoginReqSchema = z.object({
  email: z.string().trim().min(5),
  phrase: z.string().trim().min(6),
});

export type LoginReq = {
  email: string;
  phrase: string;
  type?: string;
};
