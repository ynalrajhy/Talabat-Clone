import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MenuItemCardProps } from "./types";
import Card from "./Card";

export default function MenuItemCard({ menuItem, onPress }: MenuItemCardProps) {
  console.log("MenuItemCard component rendered with menuItem:", menuItem);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.name}>{menuItem.name}</Text>
            <Text style={styles.price}>{menuItem.price} KD</Text>
          </View>
          <Text style={styles.description}>{menuItem.description}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2C3E50",
    flex: 1,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#E74C3C",
  },
  description: {
    fontSize: 14,
    color: "#7F8C8D",
    lineHeight: 20,
  },
});
