import ModelElement from "@/components/model-element";
import SearchBar from "@/components/ui/search-bar";

import { models } from "@qvac/sdk";
import { Stack } from "expo-router";
import { useState } from "react";
import { FlatList, View } from "react-native";

const ModelsDownload = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredModels = models.filter(
    (m) =>
      m.addon === "llm" &&
      m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: "Download Models",
        }}
      />
      <View className="flex-1 bg-background p-4">
        <SearchBar
          placeholder="Search models..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          className="mb-4"
        />
        <FlatList
          data={filteredModels}
          keyExtractor={(item) => item.modelId.concat(item.name)}
          renderItem={({ item }) => <ModelElement model={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      </View>
    </>
  );
};

export default ModelsDownload;
