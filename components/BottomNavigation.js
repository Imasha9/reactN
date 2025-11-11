import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform, Dimensions } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function BottomNavigation() {
  const navigation = useNavigation();
  const route = useRoute();

  const isActive = (screenName) => route.name === screenName;

  return (
    <View style={styles.bottomNav}>
      {/* Payroll */}
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => {
          if (!isActive("PayrollScreen")) navigation.navigate("PayrollScreen");
        }}
      >
        <Feather
          name="dollar-sign"
          size={width * 0.05}
          color={isActive("PayrollScreen") ? "#000" : "#61758A"}
        />
        <Text style={[styles.navText, isActive("PayrollScreen") && { color: "#000" }]}>
          Payroll
        </Text>
      </TouchableOpacity>

      {/* Attendance */}
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => {
          if (!isActive("AttendanceScreen")) navigation.navigate("AttendanceScreen");
        }}
      >
        <Feather
          name="calendar"
          size={width * 0.05}
          color={isActive("AttendanceScreen") ? "#000" : "#61758A"}
        />
        <Text style={[styles.navText, isActive("AttendanceScreen") && { color: "#000" }]}>
          Attendance
        </Text>
      </TouchableOpacity>

      {/* Dashboard center button */}
      <TouchableOpacity
        style={styles.centerButton}
        onPress={() => {
          if (!isActive("Dashboard")) navigation.navigate("Dashboard");
        }}
      >
        <Feather name="grid" size={width * 0.06} color="#FFF" />
      </TouchableOpacity>

      {/* Leave */}
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => {
          if (!isActive("LeaveScreen")) navigation.navigate("LeaveScreen");
        }}
      >
        <Feather
          name="file-text"
          size={width * 0.05}
          color={isActive("LeaveScreen") ? "#000" : "#61758A"}
        />
        <Text style={[styles.navText, isActive("LeaveScreen") && { color: "#000" }]}>
          Leave
        </Text>
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => {
          if (!isActive("Profile")) navigation.navigate("Profile");
        }}
      >
        <Feather
          name="user"
          size={width * 0.05}
          color={isActive("Profile") ? "#000" : "#61758A"}
        />
        <Text style={[styles.navText, isActive("Profile") && { color: "#000" }]}>
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderTopLeftRadius: "5%",
    borderTopRightRadius: "5%",
    paddingHorizontal: "6%",
    paddingVertical: "2%",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  navItem: {
    alignItems: "center",
    width: "15%",
  },
  navText: {
    fontSize: width * 0.02,
    lineHeight: 18,
    color: "#61758A",
    fontFamily: "InterMedium",
    fontWeight: "500",
    marginTop: "1%",
    textAlign: "center",
  },
  centerButton: {
    width: 77.44,
    height: 77.12,
    backgroundColor: "#000",
    borderRadius: 77,
    justifyContent: "center",
    alignItems: "center",
    marginTop: "-6%",
    ...Platform.select({
      ios: {
        shadowColor: "rgba(0, 0, 0, 0.4)",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
      },
      android: {
        elevation: 6,
      },
    }),
  },
});
