import { getModelInfo, models } from "@qvac/sdk";
import { type ModelElementType } from "../src/lib/types/shared";

export const getModels = async (): Promise<ModelElementType[]> => {
  return models.reduce<Promise<ModelElementType[]>>(
    async (accPromise, model) => {
      const cachedModels = await accPromise;
      if (model.addon !== "llm") {
        return cachedModels;
      }
      try {
        const modelInfo = await getModelInfo(model);

        if (modelInfo.isCached) {
          return [...cachedModels, model];
        }
      } catch (e: any) {
        console.log(e);
        // Ignore lookup errors for individual models
      }
      return cachedModels;
    },
    Promise.resolve([]),
  );
};
