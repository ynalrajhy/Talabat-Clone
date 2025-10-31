import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { menuItems } from "../../../data/menuItems";
import { restaurants } from "../../../data/restaurants";

export default function MenuItemDetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const id = params.id as string;
  const restaurantId = params.restaurantId as string;

  const [quantity, setQuantity] = useState(1);

  console.log("MenuItemDetailScreen component rendered");
  console.log("Received params:", { id, restaurantId });

  const menuItem = menuItems.find((item) => item.id === id);
  const restaurant = restaurants.find((r) => r.id === restaurantId);

  console.log("Found menu item:", menuItem);
  console.log("Found restaurant:", restaurant);
  console.log("Current quantity:", quantity);

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
      console.log("Quantity decreased to:", quantity - 1);
    }
  };

  const handleIncreaseQuantity = () => {
    setQuantity(quantity + 1);
    console.log("Quantity increased to:", quantity + 1);
  };

  const handleAddToCart = () => {
    if (menuItem) {
      console.log("Adding to cart:", {
        itemId: menuItem.id,
        quantity,
        restaurantId,
      });
      router.push(`/cart/${menuItem.id}/${quantity}/${restaurantId}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {menuItem && restaurant ? (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            <Text style={styles.title}>{menuItem.name}</Text>
            <Text style={styles.restaurantName}>From: {restaurant.name}</Text>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{menuItem.price} KD</Text>
            </View>
            <View style={styles.descriptionContainer}>
              <Text style={styles.descriptionLabel}>Description</Text>
              <Text style={styles.description}>{menuItem.description}</Text>
            </View>

            <View style={styles.quantityContainer}>
              <Text style={styles.quantityLabel}>Quantity</Text>
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  style={[
                    styles.quantityButton,
                    quantity === 1 && styles.quantityButtonDisabled,
                  ]}
                  onPress={handleDecreaseQuantity}
                  disabled={quantity === 1}
                >
                  <Text
                    style={[
                      styles.quantityButtonText,
                      quantity === 1 && styles.quantityButtonTextDisabled,
                    ]}
                  >
                    −
                  </Text>
                </TouchableOpacity>
                <Text style={styles.quantityValue}>{quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={handleIncreaseQuantity}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={styles.addToCartButton}
              onPress={handleAddToCart}
              activeOpacity={0.8}
            >
              <Text style={styles.addToCartButtonText}>
                Add to Cart • {(menuItem.price * quantity).toFixed(3)} KD
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.errorContainer}>
          <Text style={styles.error}>
            {!menuItem ? "Menu item not found" : "Restaurant not found"}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  content: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 24,
    gap: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2C3E50",
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF6B35",
    marginTop: -8,
  },
  priceContainer: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#E0E0E0",
  },
  price: {
    fontSize: 32,
    fontWeight: "700",
    color: "#E74C3C",
  },
  descriptionContainer: {
    gap: 12,
  },
  descriptionLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FF6B35",
  },
  description: {
    fontSize: 16,
    color: "#7F8C8D",
    lineHeight: 24,
  },
  quantityContainer: {
    gap: 12,
    paddingTop: 8,
  },
  quantityLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2C3E50",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FF6B35",
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButtonDisabled: {
    backgroundColor: "#E0E0E0",
  },
  quantityButtonText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  quantityButtonTextDisabled: {
    color: "#95A5A6",
  },
  quantityValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2C3E50",
    minWidth: 40,
    textAlign: "center",
  },
  addToCartButton: {
    backgroundColor: "#FF6B35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  addToCartButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    fontSize: 18,
    color: "#E74C3C",
    textAlign: "center",
  },
});
