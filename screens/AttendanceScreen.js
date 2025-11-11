import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Image,
} from "react-native";
import { useFonts } from "expo-font";
import { Calendar } from "react-native-calendars";
import BottomNavigation from "../components/BottomNavigation";

export default function AttendanceScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState("");
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const [fontsLoaded] = useFonts({
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
    InterMedium: require("../assets/fonts/Inter-Medium.otf"),
    InterBlack: require("../assets/fonts/Inter-Black.otf"),
    InterLight: require("../assets/fonts/inter-light.ttf"),
    InterSemiBold: require("../assets/fonts/Inter-SemiBold.otf"),
    PoppinsSemiBold: require("../assets/fonts/Poppins-SemiBold.ttf"),
  });
  if (!fontsLoaded) return null;

  const stats = [
    { title: "Present", value: "22", bg: "#C4EAD5", color: "#31712B" },
    { title: "Absent", value: "03", bg: "#D2E8F8", color: "#0B59A1" },
    { title: "Leaves", value: "02", bg: "#EFDDD2", color: "#E46E54" },
    { title: "Late In", value: "04", bg: "#E7DBF6", color: "#7552D9" },
    { title: "Early Out", value: "02", bg: "#FCCCCC", color: "#EE3E3E" },
    { title: "Average Hrs.", value: "7.5", bg: "#F3E8C1", color: "#E3A607" },
  ];

  const handleMonthChange = (direction) => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newDate);
  };

  // Format month & year
  const formatMonthYear = (date) => {
    const options = { month: "long", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  // Get today's date string (YYYY-MM-DD)
  const today = new Date().toISOString().split("T")[0];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={{ fontSize: 22 }}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Attendance</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* This Month’s Attendance */}
        <View style={styles.sectionLabelWrap}>
          <Text style={styles.sectionLabel}>This Month’s attendance</Text>
        </View>

        {/* Stat Cards */}
        <View style={styles.grid}>
          {stats.map((stat, idx) => (
            <View key={idx} style={[styles.card, { backgroundColor: stat.bg }]}>
              <Text style={styles.cardTitle}>{stat.title}</Text>
              <Text
                style={[styles.cardValue, { color: stat.color }]}
              >
                {stat.value}
              </Text>
            </View>
          ))}
        </View>

        {/* Overtime + Attendance History */}
        <View style={styles.overtimeHistoryWrap}>
          <View style={styles.overtimeBox}>
            <View style={styles.clockRow}>
              <Image
                source={require("../assets/clock.png")}
                style={{ width: 40, height: 40 }}
              />
              <Text style={styles.overtimeLabel}>  Overtime</Text>
            </View>
            <Text style={styles.overtimeValue}>2 hours</Text>
          </View>

          {/* Navigate to History Page */}
          <TouchableOpacity
            style={styles.historyButtonVertical}
            onPress={() => navigation.navigate("AttendanceHistoryScreen")}
          >
            <Image
              source={require("../assets/Vector.png")}
              style={{ width: 28, height: 28, marginLeft: 10 , marginTop:"3%"}}
            />
            <Text style={styles.historyText}>  Attendance History</Text>
          </TouchableOpacity>
        </View>

        {/* Calendar Card */}
        <View style={styles.bigCalendarCard}>
          {/* Custom Header */}
          <View style={styles.calendarHeader}>
            <Text style={styles.calendarMonth}>
              {formatMonthYear(currentMonth)}
            </Text>
            <View style={styles.navButtons}>
              <TouchableOpacity onPress={() => handleMonthChange(-1)}>
                <Text style={styles.navButtonText}>‹</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleMonthChange(1)}>
                <Text style={styles.navButtonText}>›</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Calendar
            key={currentMonth.toISOString()} // 🔹 ensures calendar re-renders when month changes
            current={currentMonth.toISOString().split("T")[0]}
            style={styles.reactCalendar}
            hideDayNames={true}
            hideArrows={true}
            hideExtraDays={true}
            disableMonthChange={true}
            renderHeader={() => null}
            theme={{
              backgroundColor: "#fff",
              calendarBackground: "#fff",
              textSectionTitleColor: "#2563EB",
              selectedDayBackgroundColor: "#2563EB",
              selectedDayTextColor: "#fff",
              todayTextColor: "#fff",
              dayTextColor: "#111827",
              arrowColor: "#2563EB",
              monthTextColor: "#111827",
              textDayFontFamily: "InterRegular",
              textMonthFontFamily: "InterSemiBold",
              textDayHeaderFontFamily: "InterMedium",
            }}
            onDayPress={(day) => setSelectedDate(day.dateString)}
            markedDates={{
              [today]: {
                selected: true,
                selectedColor: "#2563EB",
                customStyles: {
                  container: {
                    backgroundColor: "#2563EB",
                    borderRadius: 50,
                  },
                  text: {
                    color: "#fff",
                    fontFamily: "InterSemiBold",
                  },
                },
              },
              [selectedDate]: {
                selected: true,
                selectedColor: "#2563EB",
              },
            }}
          />
        </View>
      </ScrollView>

      <BottomNavigation navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  headerContainer: {
    paddingTop: Platform.OS === "ios" ? 50 : 30,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#F9FAFB",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: { padding: 6 },
  headerTitle: {
    fontFamily: "InterSemiBold",
    fontSize: 18,
    color: "#000",
    marginLeft: 10,
  },
  scrollContent: {
    paddingVertical: 20,
    paddingBottom: 80,
    paddingHorizontal: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  card: {
    width: "32%",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    justifyContent: "space-between",
    height: 80,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  cardTitle: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 12,
    color: "#3E3E3E",
  },
  cardValue: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 20,
    alignSelf: "flex-end",
  },
  sectionLabelWrap: { marginTop: 10, marginBottom: 16 },
  sectionLabel: {
    fontFamily: "InterSemiBold",
    fontSize: 16,
    color: "#111827",
  },
  overtimeHistoryWrap: { marginBottom: 18 },
  overtimeBox: { marginBottom: 12 },
  clockRow: { flexDirection: "row", alignItems: "center" },
  overtimeLabel: {
    fontFamily: "InterMedium",
    fontSize: 16,
    color: "#121417",
  },
  overtimeValue: {
    fontFamily: "InterRegular",
    fontSize: 14,
    color: "#61758A",
    marginTop: 6,
    marginLeft: 50,
    marginTop:"-2%",
  },
  historyButtonVertical: { flexDirection: "row", alignItems: "center" },
  historyText: {
    fontFamily: "InterMedium",
    fontSize: 16,
    color: "#121417",
    marginTop:"3%",
  },
  reactCalendar: { borderRadius: 10, elevation: 2 },
  bigCalendarCard: {
    marginTop: 18,
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  calendarMonth: {
    fontFamily: "InterSemiBold",
    fontSize: 16,
    color: "#111827",
  },
  navButtons: {
    flexDirection: "row",
    gap: 12,
  },
  navButtonText: {
    fontSize: 22,
    color: "#2563EB",
    fontFamily: "InterSemiBold",
  },
});
