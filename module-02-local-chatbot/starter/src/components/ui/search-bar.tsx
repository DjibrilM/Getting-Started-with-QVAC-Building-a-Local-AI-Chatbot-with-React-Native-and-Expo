import { cn } from "@/lib/utils";
import React from "react";
import { TextInput, TextInputProps, View } from "react-native";

export interface SearchBarProps extends TextInputProps {
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ className, ...props }) => {
  return (
    <View className="w-full">
      <TextInput
        placeholderTextColor="#71717a"
        className={cn(
          "w-full h-11 bg-white/5 border border-white/10 rounded-xl px-4 text-white text-sm",
          className
        )}
        {...props}
      />
    </View>
  );
};

export default SearchBar;
