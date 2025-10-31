import React from "react";
import { SafeAreaView, View, Text, StyleSheet, ScrollView } from "react-native";

export default function SettingsScreen() {
  console.log("SettingsScreen component rendered");

  const settingsOptions = [
    {
      id: "1",
      label: "Notifications",
      description: "Manage notification preferences",
    },
    {
      id: "2",
      label: "Payment Methods",
      description: "Add or edit payment methods",
    },
    { id: "3", label: "Addresses", description: "Manage delivery addresses" },
    { id: "4", label: "Language", description: "Change app language" },
    { id: "5", label: "About", description: "App version and information" },
  ];

  console.log("Settings options:", settingsOptions);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {settingsOptions.map((option) => (
          <View key={option.id} style={styles.settingItem}>
            <View style={styles.settingContent}>
              <Text style={styles.settingLabel}>{option.label}</Text>
              <Text style={styles.settingDescription}>
                {option.description}
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
        ))}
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
  settingItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingContent: {
    flex: 1,
    gap: 4,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
  },
  settingDescription: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  arrow: {
    fontSize: 24,
    color: "#95A5A6",
    marginLeft: 12,
  },
});
