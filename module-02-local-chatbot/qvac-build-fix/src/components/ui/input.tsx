import * as React from "react";
import { TextInput, type TextInputProps, Platform } from "react-native";
import { cn } from "@/lib/utils";

export interface InputProps extends TextInputProps {
  className?: string;
  placeholderClassName?: string;
}

const Input = React.forwardRef<TextInput, InputProps>(
  ({ className, placeholderClassName, ...props }, ref) => {
    return (
      <TextInput
        ref={ref}
        className={cn(
          "h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground",
          Platform.select({
            web: "outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          }),
          props.editable === false && "opacity-50",
          className
        )}
        placeholderTextColor="#71717a"
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
