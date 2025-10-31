import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Link } from "expo-router";
import { pastOrders } from "../../data/pastOrders";

export default function OrdersScreen() {
  console.log("OrdersScreen component rendered");
  console.log("Past orders data:", pastOrders);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Order History</Text>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {pastOrders.map((order) => {
          const isCancelled = order.status === "cancelled";
          return (
            <Link key={order.id} href={`/tracking/${order.id}/1`} asChild>
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  styles.orderCard,
                  isCancelled && styles.orderCardCancelled,
                ]}
              >
                <View style={styles.orderHeader}>
                  <Text
                    style={[
                      styles.orderId,
                      isCancelled && styles.orderIdCancelled,
                    ]}
                  >
                    {order.id}
                  </Text>
                  <View
                    style={[
                      styles.statusBadge,
                      order.status === "delivered"
                        ? styles.statusDelivered
                        : order.status === "on the way"
                        ? styles.statusOnWay
                        : order.status === "cancelled"
                        ? styles.statusCancelled
                        : styles.statusPreparing,
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {order.status.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <Text
                  style={[
                    styles.restaurant,
                    isCancelled && styles.restaurantCancelled,
                  ]}
                >
                  {order.restaurant}
                </Text>
                <View style={styles.orderFooter}>
                  <Text
                    style={[styles.date, isCancelled && styles.dateCancelled]}
                  >
                    {order.date}
                  </Text>
                  <Text
                    style={[styles.total, isCancelled && styles.totalCancelled]}
                  >
                    {order.total} KD
                  </Text>
                </View>
              </TouchableOpacity>
            </Link>
          );
        })}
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
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  orderCardCancelled: {
    opacity: 0.6,
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "#D0D0D0",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderId: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2C3E50",
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  statusDelivered: {
    backgroundColor: "#27AE60",
  },
  statusOnWay: {
    backgroundColor: "#3498DB",
  },
  statusPreparing: {
    backgroundColor: "#FF6B35",
  },
  statusCancelled: {
    backgroundColor: "#95A5A6",
  },
  statusText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 11,
  },
  restaurant: {
    fontSize: 16,
    color: "#7F8C8D",
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  date: {
    fontSize: 14,
    color: "#95A5A6",
  },
  total: {
    fontSize: 18,
    fontWeight: "700",
    color: "#E74C3C",
  },
  orderIdCancelled: {
    color: "#95A5A6",
  },
  restaurantCancelled: {
    color: "#95A5A6",
  },
  dateCancelled: {
    color: "#BDC3C7",
  },
  totalCancelled: {
    color: "#95A5A6",
  },
});
