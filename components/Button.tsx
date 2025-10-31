import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ButtonProps } from "./types";

export default function Button({
  title,
  onPress,
  variant = "primary",
}: ButtonProps) {
  console.log("Button component rendered with:", { title, variant });

  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "primary" ? styles.primary : styles.secondary,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          variant === "primary" ? styles.primaryText : styles.secondaryText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 120,
  },
  primary: {
    backgroundColor: "#FF6B35", // Orange
  },
  secondary: {
    backgroundColor: "#4ECDC4", // Green
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
  primaryText: {
    color: "#FFFFFF",
  },
  secondaryText: {
    color: "#FFFFFF",
  },
});
