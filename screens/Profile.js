import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import BottomNavigation from "../components/BottomNavigation";

export default function ProfileScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
    InterMedium: require("../assets/fonts/Inter-Medium.otf"),
    InterBlack: require("../assets/fonts/Inter-Black.otf"),
    InterLight: require("../assets/fonts/inter-light.ttf"),
    InterSemiBold: require("../assets/fonts/Inter-SemiBold.otf"),
  });

  if (!fontsLoaded) return null;

  const handlePress = (label) => {
    console.log(`${label} clicked`);
  };

  return (
    <View style={styles.mainContainer}>
      {/* === Fixed Header === */}
      <View style={styles.headerContainer}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Feather name="arrow-left" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Profile Icon and Name */}
        <View style={styles.profileSection}>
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
          <Text style={styles.profileName}>Lakidu Perera</Text>
        </View>
      </View>

      {/* === Scrollable Section === */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Section 1: Basic Details */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Basic Details</Text>
          <TouchableOpacity style={styles.editButton}
          >
            
            <Feather name="edit-2" size={16} color="#2563EB" />
            <Text style={styles.editText} onPress={() => navigation.navigate("EditProfile")}>Edit</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>Lakidu Perera</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>NIC</Text>
            <Text style={styles.value}>24253738949v</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Gender</Text>
            <Text style={styles.value}>Male</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date of Birth</Text>
            <Text style={styles.value}>1992-05-05</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Marital Status</Text>
            <Text style={styles.value}>Single</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Profile Photo</Text>
            <TouchableOpacity onPress={() => handlePress("Update")}>
              <Text style={[styles.value, styles.linkText]}>Update</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section 2: Contact Information */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <TouchableOpacity style={styles.editButton}>
            <Feather name="edit-2" size={16} color="#2563EB" />
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>0768789809</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>NIC</Text>
            <Text style={styles.value}>242547389v</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Address</Text>
            <Text style={styles.value}>123, Main Street, Colombo 7, Sri Lanka</Text>
          </View>
          <View style={{ marginBottom: 6 }}>
            <Text style={styles.label}>Emergency Contacts</Text>
            <View style={{ marginTop: 2 }}>
              <Text style={styles.valueLeft}>Father: +94 76 657 6575</Text>
              <Text style={styles.valueLeft}>Mother: +94 76 657 6575</Text>
            </View>
          </View>
        </View>

        {/* Section 3: Work Details */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Work Details</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Designation</Text>
            <Text style={styles.value}>Software Engineer</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Join Date</Text>
            <Text style={styles.value}>2021-08-15</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Confirmation Date</Text>
            <Text style={styles.value}>2022-02-15</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Contract Type</Text>
            <Text style={styles.value}>Permanent</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Promotion History</Text>
            <TouchableOpacity onPress={() => handlePress("Promotion History")}>
              <Text style={[styles.value, styles.linkText]}>View</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Transfer Records</Text>
            <TouchableOpacity onPress={() => handlePress("Transfer Records")}>
              <Text style={[styles.value, styles.linkText]}>View</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section 4: Health and Family */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Health and Family</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Blood Group</Text>
            <Text style={styles.value}>O+</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Allergies</Text>
            <Text style={styles.value}>None</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Medical Conditions</Text>
            <Text style={styles.value}>None</Text>
          </View>
          <View style={{ marginBottom: 6 }}>
            <Text style={styles.label}>Family Details</Text>
            <View style={{ marginTop: 2 }}>
              <Text style={styles.valueLeft}>Spouse: None</Text>
              <Text style={styles.valueLeft}>Children: None</Text>
            </View>
          </View>
        </View>

        {/* Section 5: Qualifications & Skills */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Qualifications & Skills</Text>
        </View>
        <View style={styles.card}>
          <View style={{ marginBottom: 6 }}>
            <Text style={styles.label}>Education History</Text>
            <Text style={styles.valueLeft}>BSc in Computer Science</Text>
          </View>
          <View style={{ marginBottom: 6 }}>
            <Text style={styles.label}>Certifications</Text>
            <Text style={styles.valueLeft}>AWS Certified Solutions Architect</Text>
          </View>
          <View style={{ marginBottom: 6 }}>
            <Text style={styles.label}>Skill Proficiency Levels</Text>
            <Text style={styles.valueLeft}>Java:Expert,Python:Advanced</Text>
          </View>
        </View>

        {/* Section 6: Bank & Payroll */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Bank & Payroll</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Bank Account Number</Text>
            <Text style={styles.value}>************90</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Branch</Text>
            <Text style={styles.value}>Colombo</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Skill Proficiency Levels</Text>
            <View style={{ flex: 1, alignItems: "flex-end" }}>
              <Text style={styles.value}>EPF: ***6</Text>
              <Text style={styles.value}>ETF: ***2</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* === Fixed Bottom Navigation === */}
      <BottomNavigation navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerContainer: {
    backgroundColor: "#F9FAFB",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingTop: "12%",
    paddingBottom: "8%",
    paddingHorizontal: "6%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: "5%",
  },
  profileSection: {
    alignItems: "center",
  },
  imageOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
  },
  imageGap: {
    width: "100%",
    height: "100%",
    borderRadius: 50,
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
    width: 85,
    height: 85,
    borderRadius: 50,
  },
  profileName: {
    fontFamily: "Inter",
    fontWeight: "700",
    color: "#000",
    fontSize: 18,
    marginTop: "4%",
  },
  scrollArea: {
    flex: 1,
    marginTop: "3%",
  },
  scrollContent: {
    alignItems: "center",
    paddingBottom: "20%",
  },
  sectionHeader: {
    width: "90%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "3%",
    marginBottom: "2%",
  },
  sectionTitle: {
    fontFamily: "InterSemiBold",
    fontSize: 13,
    color: "#111827",
    fontWeight: "600",
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  editText: {
    fontFamily: "InterSemiBold",
    fontSize: 14,
    color: "#2563EB",
    marginLeft: 4,
  },
  card: {
    width: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: "4%",
    paddingHorizontal: "5%",
    marginBottom: "4%",
    shadowColor: "#000000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  label: {
    fontFamily: "InterMedium",
    color: "#9098A3",
    fontSize: 12,
    flex: 1,
  },
  value: {
    fontFamily: "InterMedium",
    color: "#000000",
    fontSize: 12,
    flex: 1,
    textAlign: "right",
  },
  valueLeft: {
    fontFamily: "InterMedium",
    color: "#000000",
    fontSize: 12,
    textAlign: "left",
    marginTop: 2,
  },
  linkText: {
    color: "#2563EB",
    fontWeight: "500",
  },
});
