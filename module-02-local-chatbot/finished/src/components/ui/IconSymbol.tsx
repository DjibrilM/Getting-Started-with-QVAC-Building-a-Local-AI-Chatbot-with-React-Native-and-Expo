import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolViewProps, SymbolWeight } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, StyleProp, TextStyle } from "react-native";

const MAPPING: Record<string, ComponentProps<typeof MaterialIcons>["name"]> = {
  "sparkle": "stars",
  "sparkles": "auto-awesome",
  "gear": "settings",
  "cpu": "developer-board",
  "chevron.left": "chevron-left",
  "chevron.right": "chevron-right",
  "arrow.up": "arrow-upward",
  "trash": "delete",
  "download": "file-download",
  "plus": "add",
  "square.and.pencil": "edit",
  "comment.discussion": "forum",
  "history": "history",
  "archive": "archive",
  "check": "check",
  "x": "close",
  "close": "close",
  "xmark": "close",
  "xmark.circle.fill": "cancel",
  "search": "search",
  "magnifyingglass": "search",
  "alert": "warning",
  "database": "storage",
  "play": "play-arrow",
  "checkmark.circle.fill": "check-circle",
  "arrow.clockwise": "refresh",
  "arrow.left": "arrow-back",
};

export type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android/web.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight = "regular",
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  const iconName = MAPPING[name] || "help-outline";
  return <MaterialIcons color={color} size={size} name={iconName} style={style} />;
}
