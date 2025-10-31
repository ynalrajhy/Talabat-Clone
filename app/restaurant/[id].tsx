import React, { useLayoutEffect } from "react";
import { SafeAreaView, View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter, useNavigation } from "expo-router";
import { restaurants } from "../../data/restaurants";
import { menuItems } from "../../data/menuItems";
import MenuItemCard from "../../components/MenuItemCard";

export default function RestaurantDetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const navigation = useNavigation();
  const id = params.id as string;

  console.log("RestaurantDetailScreen component rendered");
  console.log("Received id from params:", id);
  console.log("All params:", params);

  const restaurant = restaurants.find((r) => r.id === id);
  const restaurantMenuItems = menuItems.filter((item) => item.id);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: restaurant?.name || "",
      headerStyle: {
        backgroundColor: "#FF6B35",
      },
      headerTintColor: "#FFFFFF",
    });
  }, [navigation, restaurant]);

  console.log("Found restaurant:", restaurant);
  console.log("Menu items for restaurant:", restaurantMenuItems);

  const handleMenuItemPress = (itemId: string, restaurantId: string) => {
    console.log(
      "Navigating to item:",
      itemId,
      "from restaurant:",
      restaurantId
    );
    router.push(`/item/${itemId}/${restaurantId}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {restaurant ? (
        <>
          <View style={styles.header}>
            <Text style={styles.title}>{restaurant.name}</Text>
            <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
            <View style={styles.infoRow}>
              <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
              <Text style={styles.deliveryTime}>
                ⏱️ {restaurant.deliveryTime} min
              </Text>
            </View>
          </View>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
          >
            <Text style={styles.menuTitle}>Menu</Text>
            {restaurantMenuItems.map((item) => (
              <MenuItemCard
                key={item.id}
                menuItem={item}
                onPress={() => handleMenuItemPress(item.id, restaurant.id)}
              />
            ))}
          </ScrollView>
        </>
      ) : (
        <Text style={styles.error}>Restaurant not found</Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FF6B35",
    marginBottom: 8,
  },
  cuisine: {
    fontSize: 16,
    color: "#7F8C8D",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    gap: 16,
  },
  rating: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF6B35",
  },
  deliveryTime: {
    fontSize: 16,
    color: "#27AE60",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  menuTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2C3E50",
    marginBottom: 16,
  },
  error: {
    fontSize: 18,
    color: "#E74C3C",
    textAlign: "center",
    marginTop: 100,
  },
});
