import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import BottomNavigation from "../components/BottomNavigation";

export default function NotificationsScreen({ navigation }) {
  const [selectedTab, setSelectedTab] = useState("All");

  const [fontsLoaded] = useFonts({
    PoppinsSemiBold: require("../assets/fonts/Poppins-SemiBold.ttf"),
    PoppinsRegular: require("../assets/fonts/Poppins-Regular.ttf"),
  });

  if (!fontsLoaded) return null;

  const notifications = [
    {
      id: 1,
      initials: "AB",
      title: "Attendance Confirmed",
      message: "You successfully checked in at 08:45 AM today.",
      time: "2m",
      unread: true,
      buttons: ["Accept", "Decline"],
    },
    {
      id: 2,
      initials: "AB",
      title: "Profile Update Successful",
      message: "Your contact number and emergency details",
      note: `"Looks perfect, send it for technical review tomorrow!"`,
      time: "8h",
      unread: false,
    },
    {
      id: 3,
      initials: "SJ",
      title: "New Feature Alert!",
      message:
        "Your salary for September 2025 has been credited to your account.",
      button: "Try now",
      time: "14h",
      unread: false,
    },
    {
      id: 4,
      initials: "SJ",
      title: "Shift Schedule Updated",
      message:
        "Your new work shift starts at 09:00 AM from October 10, 2025.",
      file: "Demo File.pdf  •  2.2 MB",
      time: "14h",
      unread: false,
    },
    {
      id: 5,
      initials: "SJ",
      title: "Performance Review",
      message:
        "Your Q3 performance review meeting is scheduled for October 15, 2025.",
      time: "15h",
      unread: false,
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>

        <View style={styles.iconRow}>
          <TouchableOpacity style={styles.iconButton}>
            <Feather name="check" size={20} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.goBack()}
          >
            <Feather name="x" size={22} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === "All" && styles.activeTab]}
          onPress={() => setSelectedTab("All")}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "All" && styles.activeTabText,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === "Unread" && styles.activeTab]}
          onPress={() => setSelectedTab("Unread")}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "Unread" && styles.activeTabText,
            ]}
          >
            Unread
          </Text>
        </TouchableOpacity>
      </View>

      {/* Notification List */}
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {notifications.map((item) => (
          <View
            key={item.id}
            style={[styles.card, item.unread && styles.unreadCard]}
          >
            <View style={styles.row}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.initials}</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.message}>{item.message}</Text>

                {item.note && <Text style={styles.note}>{item.note}</Text>}

                {item.file && (
                  <Text style={styles.file}>
                    <Feather name="file-text" size={14} /> {item.file}
                  </Text>
                )}

                {item.buttons && (
                  <View style={styles.buttonRow}>
                    {item.buttons.map((btn) => (
                      <TouchableOpacity
                        key={btn}
                        style={[
                          styles.actionButton,
                          btn === "Accept" ? styles.acceptBtn : styles.declineBtn,
                        ]}
                      >
                        <Text
                          style={[
                            styles.actionText,
                            btn === "Accept"
                              ? styles.acceptText
                              : styles.declineText,
                          ]}
                        >
                          {btn}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {item.button && (
                  <TouchableOpacity style={styles.tryNowButton}>
                    <Text style={styles.tryNowText}>{item.button}</Text>
                  </TouchableOpacity>
                )}
              </View>

              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  headerTitle: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 20,
    color: "#000",
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    marginLeft: 12,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    marginBottom: 10,
    padding: 4,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 6,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: "#fff",
    elevation: 2,
  },
  tabText: {
    fontFamily: "PoppinsRegular",
    color: "#888",
  },
  activeTabText: {
    color: "#000",
    fontFamily: "PoppinsSemiBold",
  },
  scrollContainer: {
    marginBottom: 80,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  unreadCard: {
    backgroundColor: "#e8f0ff",
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#d9e3f0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: {
    fontFamily: "PoppinsSemiBold",
    color: "#000",
  },
  title: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 14,
    color: "#000",
  },
  message: {
    fontFamily: "PoppinsRegular",
    fontSize: 13,
    color: "#555",
  },
  note: {
    fontStyle: "italic",
    color: "#666",
    fontSize: 12,
    marginTop: 3,
  },
  file: {
    fontFamily: "PoppinsRegular",
    color: "#007bff",
    fontSize: 12,
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 8,
  },
  actionButton: {
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginRight: 8,
    borderWidth: 1,
  },
  acceptBtn: {
    backgroundColor: "#007bff",
    borderColor: "#007bff",
  },
  declineBtn: {
    backgroundColor: "#fff",
    borderColor: "#ccc",
  },
  actionText: {
    fontFamily: "PoppinsSemiBold",
    fontSize: 13,
  },
  acceptText: {
    color: "#fff",
  },
  declineText: {
    color: "#333",
  },
  tryNowButton: {
    backgroundColor: "#007bff",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginTop: 8,
    alignSelf: "flex-start",
  },
  tryNowText: {
    color: "#fff",
    fontFamily: "PoppinsSemiBold",
    fontSize: 13,
  },
  time: {
    fontFamily: "PoppinsRegular",
    fontSize: 11,
    color: "#999",
    marginLeft: 6,
  },
});
