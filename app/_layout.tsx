import { Stack } from "expo-router";
import { TouchableOpacity, Text, Alert } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#FF6B35",
        },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          fontWeight: "700",
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="restaurant/[id]"
        options={{
          title: "Restaurant Details",
        }}
      />
      <Stack.Screen
        name="item/[id]/[restaurantId]"
        options={{
          title: "Item Details",
        }}
      />
      <Stack.Screen
        name="cart/[itemId]/[quantity]/[restaurantId]"
        options={{
          title: "Your Cart 🛒",
          headerStyle: {
            backgroundColor: "#E63946",
          },
          headerTintColor: "#FFFFFF",
          headerRight: () => (
            <TouchableOpacity onPress={() => Alert.alert("Cart cleared!")}>
              <Text style={{ color: "#FFFFFF", marginRight: 16 }}>Clear</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="tracking/[orderId]/[restaurantId]"
        options={{
          title: "Order Tracking",
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: "Settings",
        }}
      />
    </Stack>
  );
}
