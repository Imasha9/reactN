import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import BottomNavigation from "../components/BottomNavigation";

export default function MyAssetsScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [fontsLoaded] = useFonts({
    InterMedium: require("../assets/fonts/Inter-Medium.otf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
    InterSemiBold: require("../assets/fonts/Inter-SemiBold.otf"),
  });

  if (!fontsLoaded) return null;

  const assets = [
    { id: "A1B2C3DE5", name: "MacBook Pro 16”", assigned: "2023-01-13", category: "Electronics", status: "Good" },
    { id: "A1B2C3DE5", name: "iPhone 14 Pro", assigned: "2023-01-13", category: "Electronics", status: "Good" },
    { id: "A1B2C3DE5", name: "Epson Projector", assigned: "2023-01-13", category: "Electronics", status: "Needs Repair" },
    { id: "A1B2C3DE5", name: "Chair", assigned: "2023-01-13", category: "Documents", status: "Damaged" },
  ];

  const filteredAssets = assets.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case "Good":
        return { backgroundColor: "#DDFFDE", textColor: "#31BE00", dot: "#7FDD53" };
      case "Needs Repair":
        return { backgroundColor: "#FFDFB2", textColor: "#FB993F", dot: "#F59E0B" };
      case "Damaged":
        return { backgroundColor: "#FFDFDD", textColor: "#E21414", dot: "#E21414" };
      default:
        return { backgroundColor: "#E5E7EB", textColor: "#374151", dot: "#6B7280" };
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Assets</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Feather name="search" size={18} color="#9CA3AF" />
        <TextInput
          placeholder="Search assets"
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
      </View>

      {/* Category Filter */}
      <View style={styles.filterRow}>
        {["All", "Electronics", "Documents"].map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.filterButton,
              selectedCategory === category ? styles.filterButtonActive : styles.filterButtonInactive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === category ? styles.filterTextActive : styles.filterTextInactive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Asset List with Request Button inside ScrollView */}
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {filteredAssets.map((item) => {
          const statusStyle = getStatusStyle(item.status);
          return (
            <View key={item.name} style={styles.assetCard}>
              <View>
                <Text style={styles.assetName}>{item.name}</Text>
                <Text style={styles.assetSubText}>ID: {item.id}</Text>
                <Text style={styles.assetSubText}>Assigned: {item.assigned}</Text>
              </View>

              <View style={[styles.statusBadge, { backgroundColor: statusStyle.backgroundColor }]}>
                <View style={[styles.statusDot, { backgroundColor: statusStyle.dot }]} />
                <Text style={[styles.statusText, { color: statusStyle.textColor }]}>{item.status}</Text>
              </View>
            </View>
          );
        })}

        {/* Request Issue Button */}
        <TouchableOpacity style={styles.requestButton}>
          <Text style={styles.requestText}
          onPress={() => navigation.navigate("ReportIssueScreen")}>Request Issue</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNavigation navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: Platform.OS === "ios" ? 50 : 30,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "#fff",
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontFamily: "InterSemiBold", fontSize: 20, color: "#000" },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  searchInput: { flex: 1, marginLeft: 8, fontFamily: "InterMedium", color: "#000" },
  filterRow: { flexDirection: "row", justifyContent: "space-around", marginTop: 15, marginBottom: 10 },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    marginRight: 8, // reduced space between buttons
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 4,
  },
  filterButtonActive: { backgroundColor: "#2563EB" },
  filterButtonInactive: { backgroundColor: "#fff" },
  filterText: { fontFamily: "InterMedium", fontSize: 14 },
  filterTextActive: { color: "#fff" },
  filterTextInactive: { color: "#000" },
  scrollContainer: { paddingHorizontal: 20, paddingBottom: 30 },
  assetCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  assetName: { fontFamily: "InterSemiBold", fontSize: 14, fontWeight: "600", color: "#000" },
  assetSubText: { fontFamily: "InterMedium", fontSize: 14, fontWeight: "500", color: "rgba(0,0,0,0.42)", marginTop: 3 },
  statusBadge: { flexDirection: "row", alignItems: "center", paddingVertical: 4, paddingHorizontal: 10, borderRadius: 5 },
  statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 5 },
  statusText: { fontFamily: "PoppinsRegular", fontSize: 12 },
  requestButton: {
    backgroundColor: "#2563EB",
    marginHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  requestText: { color: "#fff", fontFamily: "InterBold", fontSize: 16 },
});
