import {
  cancel,
  completion,
  loadModel,
  unloadModel,
  VERBOSITY,
} from "@qvac/sdk";
import { useReducer, useRef } from "react";
import { Message, ModelElementType } from "../types/shared";
import { isExpoGo } from "../constant";

interface States {
  model: ModelElementType | null;
  isGenerating: boolean;
  messages: Message[];
}

type Action = Partial<States> | ((prev: States) => Partial<States>);

const SYSTEM_PROMPT =
  "You are QVAC, a helpful and knowledgeable AI assistant. You answer questions clearly and concisely.";

const useChat = () => {
  const currentRequestId = useRef("");
  const [{ model, isGenerating, messages }, dispatch] = useReducer(
    (prev: States, next: Action) => {
      const nextStates = typeof next === "function" ? next(prev) : next;

      return { ...prev, ...nextStates };
    },
    {
      model: null,
      isGenerating: false,
      messages: [],
    },
  );

  const setModel = (model: ModelElementType) => dispatch({ model });

  const handleQuery = async ({ query }: { query: string }) => {
    if (isExpoGo) {
      alert("Local AI inference requires a Development Build (npx expo run:ios or press 's' in terminal). Expo Go cannot execute native C++ models.");
      return;
    }
    if (!model) return alert("No model selected");
    let loadedModelId = "";

    try {
      dispatch({ isGenerating: true });
      const userMessage: Message = {
        content: query,
        role: "user",
        id: Date.now().toString(),
      };

      const assistantMessage: Message = {
        content: "",
        role: "assistant",
        id: (Date.now() + 1).toString(),
      };

      dispatch((prev) => ({
        ...prev,
        messages: [...prev.messages, userMessage, assistantMessage],
      }));

      const conversation = [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
        { role: "user", content: query },
      ];

      loadedModelId = await loadModel({
        modelType: "llamacpp-completion",
        modelSrc: {
          src: `registry://${model.registrySource}/${model.registryPath}`,
          name: model.name,
          modelId: model.modelId,
          registryPath: model.registryPath,
          registrySource: model.registrySource,
          expectedSize: model.expectedSize,
          addon: model.addon,
        },
        modelConfig: {
          device: "gpu",
          ctx_size: 2048,
          verbosity: VERBOSITY.ERROR,
        },
      });

      console.log("Model loaded successfully");

      const result = completion({
        modelId: loadedModelId,
        history: conversation,
        stream: true,
      });

      currentRequestId.current = result.requestId;

      for await (const chunk of result.tokenStream) {
        dispatch((prev) => ({
          ...prev,
          messages: prev.messages.map((m) =>
            m.id === assistantMessage.id
              ? { ...m, content: m.content + chunk }
              : m,
          ),
        }));
      }

      dispatch({ isGenerating: false });
    } catch (error) {
      console.log(error);
      alert("Oops Something went wrong");
    } finally {
      if (loadedModelId) unloadModel({ modelId: loadedModelId });
      currentRequestId.current = "";
    }
  };

  const cancelStream = () => {
    if (currentRequestId.current) {
      cancel({ requestId: currentRequestId.current });
      dispatch({ isGenerating: false });
    }
  };

  return { setModel, model, messages, isGenerating, handleQuery, cancelStream };
};
export default useChat;
