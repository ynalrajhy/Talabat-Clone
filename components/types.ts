import { Restaurant, MenuItem } from "../data/types";

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
}

export interface CardProps {
  children: React.ReactNode;
  style?: object;
}

export interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress?: () => void;
}

export interface MenuItemCardProps {
  menuItem: MenuItem;
  onPress?: () => void;
}
