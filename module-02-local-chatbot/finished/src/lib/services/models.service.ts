import { getModelInfo, models } from "@qvac/sdk";

export const getModels = async () => {
  try {
    return models.reduce<Promise<(typeof models)[number][]>>(
      async (accPromise, model) => {
        const acc = await accPromise;

        if (model.addon !== "llm") return acc;

        try {
          const modelInfo = await getModelInfo(model);
          if (modelInfo?.isCached) acc.push(model);
        } catch (e) {
          console.log(`Model info check failed for ${model.name}:`, e);
        }

        return acc;
      },
      Promise.resolve([] as (typeof models)[number][]),
    );
  } catch (error) {
    console.log(error);

    return [];
  }
};
