import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { restaurants } from "../../data/restaurants";
import { menuItems } from "../../data/menuItems";

export default function SearchScreen() {
  const [searchText, setSearchText] = useState("");
  const router = useRouter();

  const cuisines = ["Burgers 🍔", "Pizza 🍕", "Sushi 🍣", "Arabic 🥙"];

  console.log("SearchScreen component rendered");
  console.log("Available restaurants for search:", restaurants);
  console.log("Available menu items for search:", menuItems);
  console.log("Search text:", searchText);

  const handleSearch = () => {
    console.log("Searching for:", searchText);
    console.log("Navigating to home screen with search query");
    // Navigate to home - search params can be added later for filtering
    router.push(
      `/home${searchText ? `?search=${encodeURIComponent(searchText)}` : ""}`
    );
  };

  const handleCuisinePress = (cuisine: string) => {
    console.log("Navigating to home screen with cuisine:", cuisine);
    // Extract cuisine name without emoji for cleaner URL, or pass full string
    const cuisineName = cuisine.split(" ")[0]; // Gets "Burgers", "Pizza", etc.
    router.push(`/home?cuisine=${encodeURIComponent(cuisineName)}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Search</Text>
      <Text style={styles.description}>
        Search for restaurants, dishes, or cuisines
      </Text>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants, dishes..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor="#95A5A6"
            returnKeyType="search"
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={handleSearch}
            activeOpacity={0.8}
          >
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cuisinesContainer}>
          <Text style={styles.cuisinesTitle}>Popular Cuisines</Text>
          <View style={styles.cuisinesGrid}>
            {cuisines.map((cuisine, index) => (
              <TouchableOpacity
                key={index}
                style={styles.cuisineButton}
                onPress={() => handleCuisinePress(cuisine)}
                activeOpacity={0.7}
              >
                <Text style={styles.cuisineButtonText}>{cuisine}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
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
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: "#7F8C8D",
    textAlign: "left",
    paddingHorizontal: 20,
    marginBottom: 24,
    lineHeight: 24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
  searchContainer: {
    marginBottom: 32,
    gap: 12,
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    color: "#2C3E50",
  },
  searchButton: {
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
  searchButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  cuisinesContainer: {
    gap: 16,
  },
  cuisinesTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2C3E50",
    marginBottom: 8,
  },
  cuisinesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  cuisineButton: {
    backgroundColor: "#FF6B35",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    minWidth: 120,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  cuisineButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
