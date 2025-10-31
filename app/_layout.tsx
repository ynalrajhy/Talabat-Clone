import { Stack } from "expo-router";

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
          title: "Shopping Cart",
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
