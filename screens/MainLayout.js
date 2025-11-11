import React from "react";
import { View, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Dashboard from "./Dashboard";
import AttendanceScreen from "./AttendanceScreen";
import LeaveScreen from "./LeaveScreen";
import Profile from "./Profile";
import BottomNavigation from "../components/BottomNavigation";

const Stack = createNativeStackNavigator();

export default function MainLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Dashboard" component={Dashboard} />
          <Stack.Screen name="AttendanceScreen" component={AttendanceScreen} />
          <Stack.Screen name="LeaveScreen" component={LeaveScreen} />
          <Stack.Screen name="Profile" component={Profile} />
        </Stack.Navigator>
      </View>
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    marginBottom: 85, // leave space for bottom nav
  },
});
