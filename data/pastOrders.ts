import { PastOrder } from "./types";

export const pastOrders: PastOrder[] = [
  {
    id: "ORD001",
    restaurant: "Burger King",
    total: 5.75,
    status: "delivered",
    date: "2024-01-15",
  },
  {
    id: "ORD002",
    restaurant: "Pizza Hut",
    total: 8.4,
    status: "delivered",
    date: "2024-01-18",
  },
  {
    id: "ORD003",
    restaurant: "KFC",
    total: 7.5,
    status: "on the way",
    date: "2024-01-20",
  },
  {
    id: "ORD004",
    restaurant: "Al Baba Restaurant",
    total: 12.0,
    status: "preparing",
    date: "2024-01-21",
  },
];
