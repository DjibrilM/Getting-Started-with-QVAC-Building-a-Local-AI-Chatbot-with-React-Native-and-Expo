import { models } from "@qvac/sdk";

export type ModelElementType = (typeof models)[number];

export interface Message {
  role: "assistant" | "user";
  id: string;
  content: string;
}
