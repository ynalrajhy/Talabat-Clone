export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: number; // in minutes
}

export interface MenuItem {
  id: string;
  name: string;
  price: number; // in KD
  description: string;
}

export interface PastOrder {
  id: string;
  restaurant: string;
  total: number; // in KD
  status: "delivered" | "preparing" | "on the way" | "cancelled";
  date: string;
}
