import { models } from "@qvac/sdk";

export interface Message {
  role: "assistant" | "user";
  id: string;
  content: string;
}
export type ModelElementType = (typeof models)[number];
