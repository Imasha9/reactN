import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";
import BottomNavigation from "../components/BottomNavigation";

export default function LeaveScreen({ navigation }) {

  const [fontsLoaded] = useFonts({
    PoppinsSemiBold: require("../assets/fonts/Poppins-SemiBold.ttf"),
    PoppinsRegular: require("../assets/fonts/Poppins-Regular.ttf"),
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.centeredHeaderContainer}>
        <Text style={styles.headerText}>My Leaves</Text>
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Leave Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Leave Summary</Text>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBackground}>
              <View style={styles.progressFill} />
            </View>

            {/* Numbers */}
            <View style={styles.numbersRow}>
              <Text style={[styles.numberText, { color: "#FB993F" }]}>06</Text>
              <Text style={[styles.numberText, { color: "#3DE0E0" }]}>06</Text>
              <Text style={[styles.numberText, { color: "#5754E4" }]}>04</Text>
              <Text style={[styles.numberText, { color: "#47BF59" }]}>16</Text>
            </View>

            {/* Labels */}
            <View style={styles.labelsRow}>
              <Text style={styles.labelText}>Casual</Text>
              <Text style={styles.labelText}>Sick</Text>
              <Text style={styles.labelText}>Others</Text>
              <Text style={styles.labelText}>Leaves Left</Text>
            </View>
          </View>
        </View>

        {/* Apply Leave Button */}
        <TouchableOpacity style={styles.applyButton}  onPress={() => navigation.navigate("ApplyLeaveScreen")}>
          <Text style={styles.applyButtonText}>Apply Leave</Text>
        </TouchableOpacity>

        {/* Leaves Report */}
        <View style={styles.reportHeaderRow}>
          <Text style={styles.reportTitle}>Leaves Report</Text>
          <Ionicons name="calendar-outline" size={22} color="#2563EB" />
        </View>
        <Text style={styles.reportMonth}>September 2025</Text>

        {/* Leave Cards */}
        <View style={styles.leaveCard}>
          <Text style={styles.leaveDate}>Tuesday 29th Sep 2025</Text>
          <View style={styles.leaveRow}>
            <Text style={styles.leaveType}>
              <Text style={{ color: "#FB993F" }}>• </Text>Casual Leave
            </Text>
            <View style={[styles.statusBox, { backgroundColor: "#3E4E4E" }]}>
              <Text style={[styles.statusText, { color: "#FFFFFF" }]}>
                Pending
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.leaveCard}>
          <Text style={styles.leaveDate}>Tuesday 29th Sep 2025</Text>
          <View style={styles.leaveRow}>
            <Text style={styles.leaveType}>
              <Text style={{ color: "#47BF59" }}>• </Text>Sick Leave
            </Text>
            <View style={[styles.statusBox, { backgroundColor: "#DDFFDE" }]}>
              <Text style={[styles.statusText, { color: "#047857" }]}>
                Approved
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.leaveCard}>
          <Text style={styles.leaveDate}>Tuesday 29th Sep 2025</Text>
          <View style={styles.leaveRow}>
            <Text style={styles.leaveType}>
              <Text style={{ color: "#FB993F" }}>• </Text>Casual Leave
            </Text>
            <View style={[styles.statusBox, { backgroundColor: "#FFDFDD" }]}>
              <Text style={[styles.statusText, { color: "#DC2626" }]}>
                Rejected
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.leaveCard}>
          <Text style={styles.leaveDate}>Tuesday 29th Sep 2025</Text>
          <View style={styles.leaveRow}>
            <Text style={styles.leaveType}>
              <Text style={{ color: "#FB993F" }}>• </Text>Casual Leave
            </Text>
            <View style={[styles.statusBox, { backgroundColor: "#FFDFDD" }]}>
              <Text style={[styles.statusText, { color: "#DC2626" }]}>
                Rejected
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  centeredHeaderContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
    backgroundColor: "#fff",
  },

  headerText: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 22,
    color: "#111827",
    marginTop:"10%"
  },

  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 16,
  },

  cardTitle: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 16,
    color: "#6B6B6B",
    marginBottom: 16,
  },

  progressContainer: {
    marginBottom: 30,
  },

  progressBackground: {
    height: 14,
    backgroundColor: "#F4F4F4",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 12,
  },

  progressFill: {
    height: "100%",
    width: "70%",
    backgroundColor: "#47BF59",
  },

  numbersRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },

  numberText: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 16,
  },

  labelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  labelText: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 12,
    color: "#111827",
  },

  applyButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 20,
  },

  applyButtonText: {
    fontFamily: "PoppinsRegular",
    fontSize: 16,
    color: "#fff",
  },

  reportHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  reportTitle: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 16,
    color: "#000000",
  },

  reportMonth: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 14,
    color: "#6B6B6B",
    marginBottom: 12,
  },

  leaveCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  leaveDate: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 14,
    color: "#000000",
    marginBottom: 6,
  },

  leaveRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leaveType: {
    fontFamily: "PoppinsRegular",
    fontSize: 13,
    color: "#9A9A9A",
  },

  statusBox: {
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },

  statusText: {
    fontFamily: "PoppinsRegular",
    fontSize: 12,
  },
});
