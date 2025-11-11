import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { Feather, MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import BottomNavigation from "../components/BottomNavigation";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

const STORAGE_KEY = "UNREAD_NOTIFICATION_COUNT";

export default function DashboardScreen({ navigation }) {
  const [activeButton, setActiveButton] = useState(null);
  const [notificationCount, setNotificationCount] = useState(0);

  const [fontsLoaded] = useFonts({
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
    InterMedium: require("../assets/fonts/Inter-Medium.otf"),
    InterBlack: require("../assets/fonts/Inter-Black.otf"),
    InterLight: require("../assets/fonts/inter-light.ttf"),
    InterSemiBold: require("../assets/fonts/Inter-SemiBold.otf"),
  });

  // === move helper functions above useEffect ===

  const ensureInitialCount = async () => {
    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY);
      if (existing === null) {
        // default example count (change as needed)
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(3));
      }
    } catch (e) {
      // ignore storage errors - fallback handled in loadNotificationCount
      console.warn("Error ensuring initial notification count:", e);
    }
  };

  const loadNotificationCount = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        setNotificationCount(0);
      } else {
        const parsed = parseInt(JSON.parse(raw), 10);
        setNotificationCount(Number.isFinite(parsed) ? parsed : 0);
      }
    } catch (e) {
      console.warn("Error loading notification count:", e);
      setNotificationCount(0);
    }
  };

  // mark all read in storage and state
  const markAllRead = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(0));
      setNotificationCount(0);
    } catch (e) {
      console.warn("Error marking notifications read:", e);
      setNotificationCount(0);
    }
  };

  // load initial count from storage on mount
  useEffect(() => {
    (async () => {
      await ensureInitialCount();
      await loadNotificationCount();
    })();
  }, []);

  // reload count whenever screen gains focus (e.g., after returning from NotificationsScreen)
  useFocusEffect(
    useCallback(() => {
      loadNotificationCount();
    }, [])
  );

  if (!fontsLoaded) return null;

  const handlePress = (buttonName) => {
    setActiveButton(buttonName);
  };

  const QuickButton = ({ title, onPress }) => {
    const isActive = activeButton === title;
    return (
      <TouchableOpacity
        style={[
          styles.quickButton,
          { backgroundColor: isActive ? "#2563EB" : "rgba(37, 99, 235, 0.25)" },
        ]}
        onPress={() => {
          handlePress(title);
          if (onPress) onPress();
        }}
      >
        <Text
          style={[
            styles.quickButtonText,
            { color: isActive ? "#FFFFFF" : "#2563EB" },
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };

  // called when bell pressed — navigates and marks read (example behavior)
  const onPressBell = async () => {
    navigation.navigate("NotificationsScreen", { from: "Dashboard" });
    await markAllRead();
  };

  // Render count text with a cap
  const renderBadgeText = (count) => {
    if (!count || count <= 0) return null;
    if (count > 99) return "99+";
    return String(count);
  };

  return (
    <View style={styles.mainContainer}>
      {/* === Top Card === */}
      <View style={styles.topCard}>
        <View style={styles.headerRow}>
          <Text style={styles.headerText}>Dashboard</Text>

          {/* ✅ Touchable Bell Icon */}
          <TouchableOpacity
            style={styles.bellTouch}
            onPress={onPressBell}
            activeOpacity={0.7}
          >
            <View style={styles.bellContainer}>
              <Feather
                name="bell"
                size={24}
                color="#000"
                style={styles.bellIcon}
              />
              {notificationCount > 0 && (
                <View style={styles.notificationBadge} pointerEvents="none">
                  <Text style={styles.badgeText}>
                    {renderBadgeText(notificationCount)}
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* === Profile Section === */}
        <View style={styles.profileRow}>
          <View style={styles.imageOuter}>
            <View style={styles.imageGap}>
              <View style={styles.imageInner}>
                <Image
                  source={require("../assets/Ellipse 6.png")}
                  style={styles.profileImage}
                />
              </View>
            </View>
          </View>

          <View style={styles.textContainer}>
            <Text style={styles.welcomeText}>Welcome Back,</Text>
            <Text style={styles.profileName}>Lakidu Perera</Text>
          </View>
        </View>
      </View>

      {/* === Scrollable Content === */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.otherContent}>
          {/* === Stats Section === */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Image
                source={require("../assets/leave.png")}
                style={styles.statImage}
              />
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.statTitleCustom}>Leave Balance</Text>
                <Text style={styles.statValueCustom}>12 days</Text>
              </View>
            </View>

            <View style={styles.statBox}>
              <Image
                source={require("../assets/pending.png")}
                style={styles.statImage}
              />
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.statTitleCustom}>Pending</Text>
                <Text style={styles.statValueCustom}>3</Text>
              </View>
            </View>
          </View>

          {/* === Attendance Card === */}
          <View
            style={[styles.attendanceBox, { flexDirection: "row", alignItems: "center" }]}
          >
            <Image
              source={require("../assets/attendance.png")}
              style={styles.statImage}
            />
            <View style={{ marginLeft: 8 }}>
              <Text style={styles.statTitleCustom}>Attendance</Text>
              <Text style={styles.statValueCustom}>Present</Text>
            </View>
          </View>

          {/* === Quick Actions === */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsRow}>
              <QuickButton
                title="My Leaves"
                onPress={() => navigation.navigate("LeaveScreen")}
              />
              <QuickButton
                title="View Payslips"
                onPress={() => navigation.navigate("PayrollScreen")}
              />
            </View>
            <View style={styles.quickActionsRow}>
              <QuickButton
                title="Assets"
                onPress={() => navigation.navigate("MyAssetsScreen")}
              />
              <QuickButton
                title="Attendance"
                onPress={() => navigation.navigate("AttendanceScreen")}
              />
            </View>
          </View>

          {/* === Notifications Section === */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { marginTop: "-5%" }]}>
              Notifications
            </Text>
            <View style={styles.notificationItem}>
              <Feather name="calendar" size={18} color="#2563EB" />
              <View style={{ marginLeft: "3%" }}>
                <Text style={styles.notificationTitle}>Upcoming Trainings</Text>
                <Text style={styles.notificationSubtitle}>
                  Training on New Software
                </Text>
              </View>
            </View>
            <View style={styles.notificationItem}>
              <Ionicons name="time-sharp" size={18} color="#2563EB" />
              <View style={{ marginLeft: "3%" }}>
                <Text style={styles.notificationTitle}>Project Deadlines</Text>
                <Text style={styles.notificationSubtitle}>
                  Deadline for the Project Report
                </Text>
              </View>
            </View>
          </View>

          {/* === Performance Section === */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { marginTop: "-5%" }]}>
              Performance
            </Text>
            <View style={styles.statsRow}>
              <View style={[styles.statBox, { marginTop: "-6%" }]}>
                <Image
                  source={require("../assets/leave.png")}
                  style={styles.statImage}
                />
                <View style={{ marginLeft: 8 }}>
                  <Text style={styles.statTitleCustom}>Rating</Text>
                  <Text style={styles.statValueCustom}>4.5/5</Text>
                </View>
              </View>
              <View style={[styles.statBox, { marginTop: "-6%" }]}>
                <MaterialCommunityIcons name="folder" size={18} color="#EF4444" />
                <View style={{ marginLeft: 8 }}>
                  <Text style={styles.statTitleCustom}>Projects</Text>
                  <Text style={styles.statValueCustom}>15</Text>
                </View>
              </View>
            </View>
          </View>

          {/* === Pending Tasks Section === */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { marginTop: "-4%" }]}>
              Pending Tasks
            </Text>
            <View style={styles.simpleTaskRow}>
              <Feather name="file-text" size={18} color="#2563EB" />
              <Text style={[styles.simpleTaskText, { marginLeft: 8 }]}>
                Review and approve timesheets
              </Text>
            </View>

            <View style={styles.simpleTaskRow}>
              <Feather name="check-square" size={18} color="#2563EB" />
              <Text
                style={[
                  styles.simpleTaskText,
                  { marginLeft: 8, color: "#9098A3" },
                ]}
              >
                Complete Onboarding checklist
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* === Bottom Navigation === */}
      <BottomNavigation navigation={navigation} />
    </View>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    alignItems: "center",
    paddingBottom: "20%",
  },
  topCard: {
    width: "90%",
    height: "18%",
    backgroundColor: "#F9FAFB",
    borderRadius: 15,
    marginTop: "15%",
    alignSelf: "center",
    paddingHorizontal: "5%",
    paddingVertical: "3%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "2%",
  },
  headerText: {
    fontFamily: "InterSemiBold",
    fontWeight: "600",
    fontSize: 20,
    color: "#000",
  },
  bellTouch: {
    borderRadius: 20,
    padding: 2,
  },
  bellContainer: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: -4,
    right: -6,
    backgroundColor: "#EF4444",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    textAlign: "center",
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: "5%",
  },
  imageOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    padding: 4,
  },
  imageGap: {
    width: "100%",
    height: "100%",
    borderRadius: 36,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  imageInner: {
    width: "90%",
    height: "90%",
    justifyContent: "center",
    alignItems: "center",
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 60,
  },
  textContainer: {
    marginLeft: "3%",
  },
  welcomeText: {
    fontFamily: "InterSemiBold",
    fontWeight: "600",
    fontSize: 15,
    color: "#6C7278",
  },
  profileName: {
    fontFamily: "InterSemiBold",
    fontWeight: "600",
    color: "#000",
    fontSize: 16,
    marginTop: "1%",
  },
  otherContent: {
    width: "90%",
    marginTop: "3%",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: "5%",
  },
  statBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: "4%",
    width: "47%",
    elevation: 2,
    marginTop: "-3%",
  },
  statTitleCustom: {
    fontSize: 16,
    color: "#9098A3",
    fontFamily: "InterSemiBold",
    fontWeight: "600",
  },
  statValueCustom: {
    fontSize: 16,
    color: "#111827",
    fontFamily: "InterSemiBold",
    fontWeight: "600",
  },
  statImage: {
    width: 28,
    height: 28,
    resizeMode: "contain",
  },
  attendanceBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    padding: "4%",
    marginTop: "4%",
  },
  section: {
    marginTop: "5%",
    marginBottom: "2%",
  },
  sectionTitle: {
    fontFamily: "InterSemiBold",
    fontWeight: "600",
    fontSize: 16,
    color: "#111827",
    marginBottom: "4%",
    textAlign: "left",
  },
  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: "4%",
  },
  quickButton: {
    width: "47%",
    paddingVertical: "4%",
    borderRadius: 10,
    alignItems: "center",
  },
  quickButtonText: {
    fontFamily: "InterSemiBold",
    fontWeight: "600",
    fontSize: 14,
  },
  notificationItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: "3%",
  },
  notificationTitle: {
    color: "#111827",
    fontSize: 14,
    marginTop: "1%",
    fontFamily: "InterSemiBold",
    fontWeight: "600",
  },
  notificationSubtitle: {
    color: "#9098A3",
    fontSize: 11,
    marginTop: "3%",
    fontFamily: "InterSemiBold",
    fontWeight: "600",
  },
  simpleTaskRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  simpleTaskText: {
    fontFamily: "InterSemiBold",
    fontWeight: "600",
    fontSize: 14.46,
    color: "#9098A3",
  },
});
