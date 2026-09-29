import {
  cancel,
  completion,
  loadModel,
  unloadModel,
  VERBOSITY,
} from "@qvac/sdk";
import { useReducer, useRef } from "react";
import { Message, ModelElementType } from "../types/shared";

interface States {
  model: ModelElementType | null;
  isGenerating: boolean;
  messages: Message[];
}

const SYSTEM_PROMPT =
  "You are QVAC, a helpful and knowledgeable AI assistant. You answer questions clearly and concisely.";
type Action = Partial<States> | ((prev: States) => Partial<States>);

const useChat = () => {
  const currentRequestId = useRef("");
  const [{ model, messages, isGenerating }, dispatch] = useReducer(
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
  const handleQuery = async (query: string) => {
    if (!model) return alert("No model selected!");
    let loadedModelId = "";

    try {
      dispatch({ isGenerating: true });

      const timestamp = Date.now();
      const userMessage: Message = {
        id: `${timestamp}-user`,
        role: "user",
        content: query,
      };

      const assistantMessage: Message = {
        id: `${timestamp}-assistant`,
        role: "assistant",
        content: "",
      };

      const conversation = [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
        { role: "user", content: query },
      ];

      dispatch((prev) => ({
        ...prev,
        messages: [...prev.messages, userMessage, assistantMessage],
      }));
      loadedModelId = await loadModel({
        modelType: "llamacpp-completion",
        modelSrc: {
          name: model.name,
          registrySource: model.registrySource,
          registryPath: model.registryPath,
          src: `registry://${model.registrySource}/${model.registryPath}`,
        },
        modelConfig: {
          device: "gpu",
          ctx_size: 2048,
          verbosity: VERBOSITY.ERROR,
        },
      });

      const result = completion({
        modelId: loadedModelId,
        history: conversation,
        stream: true,
      });

      currentRequestId.current = result.requestId;

      for await (const chunk of result.tokenStream) {
        dispatch((prev) => ({
          ...prev,
          messages: prev.messages.map((message) =>
            message.id === assistantMessage.id
              ? { ...message, content: message.content + chunk }
              : message,
          ),
        }));
      }

      dispatch({ isGenerating: false });
    } catch (error) {
      console.log(error);
    } finally {
      if (loadedModelId) unloadModel({ modelId: loadedModelId });
      currentRequestId.current = "";
    }
  };

  const abortQuery = () => {
    cancel({ requestId: currentRequestId.current });
    dispatch({ isGenerating: false });
  };

  return { setModel, handleQuery, abortQuery, isGenerating, messages };
};

export default useChat;
