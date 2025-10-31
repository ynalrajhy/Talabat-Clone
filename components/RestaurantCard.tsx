import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { RestaurantCardProps } from "./types";
import Card from "./Card";

export default function RestaurantCard({
  restaurant,
  onPress,
}: RestaurantCardProps) {
  console.log("RestaurantCard component rendered with restaurant:", restaurant);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card>
        <View style={styles.container}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
          <View style={styles.infoRow}>
            <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
            <Text style={styles.deliveryTime}>
              ⏱️ {restaurant.deliveryTime} min
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2C3E50",
  },
  cuisine: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  rating: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B35",
  },
  deliveryTime: {
    fontSize: 14,
    color: "#27AE60",
  },
});
