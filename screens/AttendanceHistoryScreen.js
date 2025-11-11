import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from "react-native";
import { useFonts } from "expo-font";
import BottomNavigation from "../components/BottomNavigation";

export default function AttendanceHistoryScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    InterMedium: require("../assets/fonts/Inter-Medium.otf"),
    InterLight: require("../assets/fonts/inter-light.ttf"),
  });
  if (!fontsLoaded) return null;

  const today = new Date();
  const todayString = today.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Sample data to fill the page
  const data = Array.from({ length: 25 }).map((_, i) => ({
    date: `Oct ${25 - i}`,
    day: ["Fri", "Thu", "Wed", "Tue", "Mon", "Sun", "Sat"][i % 7],
    status: i % 5 === 0 ? "Absent" : "Present",
    in: i % 5 === 0 ? "-" : "8:50 AM",
    out: i % 5 === 0 ? "-" : "3:15 PM",
    hours: i % 5 === 0 ? "-" : "6h 25m",
  }));

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Today Header */}
       {/* Today Header */}
<View style={styles.todayContainer}>
  <Text style={styles.todayHeader}>Today</Text>
  <Text style={styles.durationText}>6 hours and 9 mins</Text>
</View>


        {/* Table Header */}
        <View style={styles.tableHeader}>
          <Text style={styles.headerCell}>Date</Text>
          <Text style={styles.headerCell}>Day</Text>
          <Text style={styles.headerCell}>Status</Text>
          <Text style={styles.headerCell}>In</Text>
          <Text style={styles.headerCell}>Out</Text>
          <Text style={styles.headerCell}>Hours</Text>
        </View>

        {/* Table Rows */}
        {data.map((row, index) => (
          <View
            key={index}
            style={[
              styles.tableRow,
              { backgroundColor: index % 2 === 0 ? "#F9F9F9" : "#FFFFFF" },
            ]}
          >
            <Text style={styles.cell}>{row.date}</Text>
            <Text style={styles.cell}>{row.day}</Text>
            <Text style={styles.cell}>{row.status}</Text>
            <Text style={styles.cell}>{row.in}</Text>
            <Text style={styles.cell}>{row.out}</Text>
            <Text style={styles.cell}>{row.hours}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  contentContainer: { padding: 16, paddingBottom: 80 }, 
  todayContainer: {
    alignItems: "center",  
    marginTop: "15%",      
    marginBottom: 16,      
  },
  todayHeader: {
    fontFamily: "InterMedium",
    fontSize: 28,
    color: "#111827",
  },
  durationText: {
    fontFamily: "InterMedium",
    fontSize: 19,
    color: "#61758A",
    marginTop: 4, 
  },
  
  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
    paddingVertical: 6,
  },
  headerCell: {
    flex: 1,
    fontFamily: "InterMedium",
    fontSize: 10,
    color: "#111827",
    textAlign: "center",
  },
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
    paddingVertical: 6,
  },
  cell: {
    flex: 1,
    textAlign: "center",
    fontFamily: "InterLight",
    fontSize: 10,
    color: "#111827",
  },
});
