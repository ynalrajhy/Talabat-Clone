import React, { useLayoutEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter, useNavigation } from "expo-router";
import { restaurants } from "../../../data/restaurants";

export default function OrderTrackingScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const navigation = useNavigation();
  const orderId = params.orderId as string;
  const restaurantId = params.restaurantId as string;

  console.log("OrderTrackingScreen component rendered");
  console.log("Received params:", { orderId, restaurantId });

  const restaurant = restaurants.find((r) => r.id === restaurantId);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: `Order #${orderId}`,
      headerRight: () => (
        <TouchableOpacity onPress={() => Alert.alert("Calling support...")}>
          <Text style={{ color: "#FFFFFF", marginRight: 16 }}>📞 Call</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, orderId]);

  console.log("Found restaurant:", restaurant);

  const handleViewAllOrders = () => {
    console.log("Navigating to orders screen");
    router.push("/orders");
  };

  if (!restaurant) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.error}>Restaurant not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Order Tracking</Text>

        <View style={styles.orderSection}>
          <Text style={styles.orderNumberLabel}>Order Number</Text>
          <Text style={styles.orderNumber}>#{orderId}</Text>
        </View>

        <View style={styles.restaurantSection}>
          <Text style={styles.restaurantLabel}>Restaurant</Text>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
        </View>

        <View style={styles.statusSection}>
          <Text style={styles.statusMessage}>Preparing your food 🍳</Text>
        </View>

        <View style={styles.timeSection}>
          <Text style={styles.estimatedTimeLabel}>Estimated delivery time</Text>
          <Text style={styles.estimatedTime}>
            {restaurant.deliveryTime} minutes
          </Text>
        </View>

        <TouchableOpacity
          style={styles.viewOrdersButton}
          onPress={handleViewAllOrders}
          activeOpacity={0.8}
        >
          <Text style={styles.viewOrdersButtonText}>View All Orders</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  content: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 24,
    width: "100%",
    gap: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FF6B35",
    textAlign: "center",
    marginBottom: 8,
  },
  orderSection: {
    alignItems: "center",
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#E0E0E0",
  },
  orderNumberLabel: {
    fontSize: 14,
    color: "#7F8C8D",
    marginBottom: 8,
  },
  orderNumber: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2C3E50",
  },
  restaurantSection: {
    gap: 8,
  },
  restaurantLabel: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  restaurantName: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FF6B35",
  },
  statusSection: {
    alignItems: "center",
    paddingVertical: 16,
    backgroundColor: "#FFF5F0",
    borderRadius: 12,
  },
  statusMessage: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FF6B35",
  },
  timeSection: {
    alignItems: "center",
    gap: 8,
  },
  estimatedTimeLabel: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  estimatedTime: {
    fontSize: 18,
    fontWeight: "700",
    color: "#27AE60",
  },
  viewOrdersButton: {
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
  viewOrdersButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  errorContainer: {
    alignItems: "center",
  },
  error: {
    fontSize: 18,
    color: "#E74C3C",
    textAlign: "center",
  },
});
