import Constants, { ExecutionEnvironment } from "expo-constants";
import { TurboModuleRegistry } from "react-native";
import { Message } from "./types/shared";

export const isBareKitAvailable = (): boolean => {
  try {
    return TurboModuleRegistry.get("BareKit") != null;
  } catch {
    return false;
  }
};

export const isExpoGo =
  Constants.appOwnership === "expo" ||
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient ||
  !isBareKitAvailable();

export const DUMMY_MESSAGES: Message[] = [
  {
    id: "1",
    role: "user",
    content: "Hi! Can you show me some examples of markdown?",
  },
  {
    id: "2",
    role: "assistant",
    content:
      "Of course! Here are some examples of markdown formatting:\n\n# Heading 1\n## Heading 2\n### Heading 3\n\n**Bold Text**\n*Italic Text*\n~~Strikethrough~~\n\n> This is a blockquote.\n\n- List Item 1\n- List Item 2\n\n1. Numbered Item 1\n2. Numbered Item 2\n\n[Link to Google](https://www.google.com)\n\n`Inline Code`",
  },
  {
    id: "3",
    role: "user",
    content: "What about a code block or a table?",
  },
  {
    id: "4",
    role: "assistant",
    content:
      "Here is a code block:\n\n```javascript\nfunction sayHello() {\n  console.log('Hello, World!');\n}\n```\n\nAnd here is a simple table:\n\n| Header 1 | Header 2 |\n| -------- | -------- |\n| Cell 1   | Cell 2   |\n| Cell 3   | Cell 4   |",
  },
];
