import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { menuItems } from "../../../../data/menuItems";
import { restaurants } from "../../../../data/restaurants";

export default function CartScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const itemId = params.itemId as string;
  const quantityStr = params.quantity as string;
  const restaurantId = params.restaurantId as string;

  const quantity = parseInt(quantityStr, 10);
  const deliveryFee = 0.5;

  console.log("CartScreen component rendered");
  console.log("Received params:", {
    itemId,
    quantity: quantityStr,
    restaurantId,
  });

  const menuItem = menuItems.find((item) => item.id === itemId);
  const restaurant = restaurants.find((r) => r.id === restaurantId);

  console.log("Found menu item:", menuItem);
  console.log("Found restaurant:", restaurant);
  console.log("Quantity:", quantity);

  const subtotal = menuItem ? menuItem.price * quantity : 0;
  const total = subtotal + deliveryFee;

  console.log("Calculations:", {
    subtotal,
    deliveryFee,
    total,
  });

  const handlePlaceOrder = () => {
    const orderId = Math.floor(Math.random() * 10000);
    console.log("Placing order:", {
      orderId,
      restaurantId,
      itemId,
      quantity,
      total,
    });
    router.push(`/tracking/${orderId}/${restaurantId}`);
  };

  if (!menuItem || !restaurant) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Shopping Cart</Text>
        <View style={styles.errorContainer}>
          <Text style={styles.error}>
            {!menuItem ? "Menu item not found" : "Restaurant not found"}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Shopping Cart</Text>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.orderCard}>
          <Text style={styles.cardTitle}>Order Summary</Text>

          <View style={styles.itemSection}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemName}>{menuItem.name}</Text>
              <Text style={styles.itemPrice}>{menuItem.price} KD</Text>
            </View>
            <Text style={styles.restaurantName}>From: {restaurant.name}</Text>
            <Text style={styles.quantityText}>Quantity: {quantity}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summarySection}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>{subtotal.toFixed(3)} KD</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
              <Text style={styles.summaryValue}>
                {deliveryFee.toFixed(3)} KD
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{total.toFixed(3)} KD</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.placeOrderButton}
          onPress={handlePlaceOrder}
          activeOpacity={0.8}
        >
          <Text style={styles.placeOrderButtonText}>Place Order</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FF6B35",
    padding: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2C3E50",
    marginBottom: 16,
  },
  itemSection: {
    gap: 8,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2C3E50",
    flex: 1,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: "700",
    color: "#E74C3C",
  },
  restaurantName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B35",
  },
  quantityText: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 16,
  },
  summarySection: {
    gap: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 16,
    color: "#7F8C8D",
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 2,
    borderTopColor: "#E0E0E0",
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2C3E50",
  },
  totalValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#E74C3C",
  },
  placeOrderButton: {
    backgroundColor: "#FF6B35",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  placeOrderButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  error: {
    fontSize: 18,
    color: "#E74C3C",
    textAlign: "center",
  },
});
