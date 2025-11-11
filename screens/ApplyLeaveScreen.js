import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
  Modal,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import RNPickerSelect from "react-native-picker-select";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as DocumentPicker from "expo-document-picker";
import { useFonts } from "expo-font";
import BottomNavigation from "../components/BottomNavigation";

export default function ApplyLeaveScreen({ navigation }) {
  const [leaveType, setLeaveType] = useState("");
  const [reason, setReason] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [attachment, setAttachment] = useState("");
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  const [fontsLoaded] = useFonts({
    PoppinsSemiBold: require("../assets/fonts/Poppins-SemiBold.ttf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
    InterSemiBold: require("../assets/fonts/Inter-SemiBold.otf"),
  });

  if (!fontsLoaded) return null;

  const formatDate = (date) => {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day < 10 ? "0" + day : day}/${month < 10 ? "0" + month : month}/${year}`;
  };

  // ✅ Fixed attachment handler
  const handleAttachment = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const fileName = file.name || file.uri.split("/").pop();
        setAttachment(fileName);
      } else if (result.name) {
        // Old format fallback
        setAttachment(result.name);
      } else {
        setAttachment("");
      }
    } catch (err) {
      console.log("Document picker error:", err);
      setAttachment("");
    }
  };

  const handleSubmit = () => {
    setSuccessModalVisible(true);
    setLeaveType("");
    setReason("");
    setStartDate("");
    setEndDate("");
    setAttachment("");
  };

  return (
    <View style={styles.mainContainer}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#000" />
          <Text style={styles.headerTitle}>Apply For Leave</Text>
        </TouchableOpacity>
      </View>

      {/* Scroll Content */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Leave Type */}
        <View style={styles.inputContainer}>
          <RNPickerSelect
            placeholder={{
              label: "Select Leave Type",
              value: null,
              color: "#121417",
            }}
            value={leaveType}
            onValueChange={setLeaveType}
            items={[
              { label: "Sick Leave", value: "Sick Leave" },
              { label: "Casual Leave", value: "Casual Leave" },
              { label: "Vacation", value: "Vacation" },
            ]}
            style={{
              inputIOS: { ...styles.inputUniform, color: leaveType ? "#000" : "#121417" },
              inputAndroid: { ...styles.inputUniform, color: leaveType ? "#000" : "#121417" },
              iconContainer: { top: 15, right: 12 },
              placeholder: { color: "#121417", fontFamily: "InterRegular", fontSize: 16 },
            }}
            useNativeAndroidPickerStyle={false}
            Icon={() => <Feather name="chevron-down" size={20} color="gray" />}
          />
        </View>

        {/* Reason */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.inputUniform}
            placeholder="Reason For Leave"
            placeholderTextColor="#121417"
            value={reason}
            onChangeText={setReason}
          />
        </View>

        {/* Start and End Date */}
        <View style={styles.dateRow}>
          <TouchableOpacity
            style={[styles.dateInput, { marginRight: 10 }]}
            onPress={() => setShowStartPicker(true)}
          >
            <Text
              style={{
                color: startDate ? "#000" : "#121417",
                fontFamily: "InterRegular",
                fontSize: 16,
              }}
            >
              {startDate || "Start Date"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dateInput} onPress={() => setShowEndPicker(true)}>
            <Text
              style={{
                color: endDate ? "#000" : "#121417",
                fontFamily: "InterRegular",
                fontSize: 16,
              }}
            >
              {endDate || "End Date"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Date Pickers */}
        {showStartPicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="spinner"
            onChange={(event, date) => {
              if (date) setStartDate(formatDate(date));
              setShowStartPicker(false);
            }}
          />
        )}
        {showEndPicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="spinner"
            onChange={(event, date) => {
              if (date) setEndDate(formatDate(date));
              setShowEndPicker(false);
            }}
          />
        )}

        {/* Attachment */}
        <TouchableOpacity style={styles.attachmentBox} onPress={handleAttachment}>
          <Feather name="paperclip" size={18} color="#2563EB" />
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text
              style={{ color: "#121417", fontFamily: "InterRegular", fontSize: 16 }}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {attachment || "Add Attachments"}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit Application</Text>
        </TouchableOpacity>

        {/* Leave Requests */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Leave Requests</Text>

          <View style={styles.requestRow}>
            <Text style={styles.requestLabel}>10 days</Text>
            <Text style={styles.requestStatus}>Available</Text>
          </View>
          <Text style={styles.subText}>Vacation</Text>

          <View style={styles.requestRow}>
            <Text style={styles.requestLabel}>Pending</Text>
            <Text style={styles.requestStatus}>2</Text>
          </View>
          <Text style={styles.subText}>Vacation</Text>

          <View style={styles.requestRow}>
            <Text style={styles.requestLabel}>Approved</Text>
            <Text style={styles.requestStatus}>1</Text>
          </View>
          <Text style={styles.subText}>Sick Leave</Text>
        </View>

        {/* Leave Balance */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Leave Balance</Text>

          <View style={styles.requestRow}>
            <Text style={styles.requestLabel}>5 days</Text>
            <Text style={styles.requestStatus}>Available</Text>
          </View>
          <Text style={styles.subText}>Sick Leave</Text>

          <View style={styles.requestRow}>
            <Text style={styles.requestLabel}>3 days</Text>
            <Text style={styles.requestStatus}>Available</Text>
          </View>
          <Text style={styles.subText}>Casual Leave</Text>
        </View>

        {/* Past Leave Example */}
        <View style={styles.sectionContainer}>
          <Text style={styles.subText}>2024-05-10</Text>
          <Text style={[styles.subText, { color: "#2563EB" }]}>Sick Leave</Text>
        </View>
      </ScrollView>

      <BottomNavigation navigation={navigation} />

      {/* Success Modal */}
      <Modal
        visible={successModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setSuccessModalVisible(false)}
      >
        <View style={modalStyles.overlay}>
          <View style={modalStyles.modalBox}>
            <TouchableOpacity
              style={modalStyles.closeButton}
              onPress={() => setSuccessModalVisible(false)}
            >
              <Feather name="x" size={22} color="#000" />
            </TouchableOpacity>
            <Text style={modalStyles.successText}>Successful</Text>

            <View style={modalStyles.iconContainer}>
              <View style={modalStyles.checkCircle}>
                <Feather name="check" size={48} color="#fff" />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Modal styles
const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: "center",
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 15,
    right: 15,
  },
  iconContainer: {
    marginBottom: 20,
  },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },
  successText: {
    fontSize: 18,
    fontFamily: "InterSemiBold",
    color: "#121417",
    marginBottom: 5,
    textAlign: "center",
  },
});

// Main styles
const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: "#fff" },
  headerContainer: {
    paddingTop: Platform.OS === "ios" ? 50 : 30,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "#F9FAFB",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: { flexDirection: "row", alignItems: "center" },
  headerTitle: {
    fontFamily: "InterSemiBold",
    fontSize: 20,
    marginLeft: 10,
    color: "#1E293B",
  },
  scrollContent: {
    paddingVertical: 20,
    alignItems: "center",
    paddingBottom: "30%",
  },
  inputContainer: { width: "90%", marginBottom: 15 },
  inputUniform: {
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    color: "#000",
    height: 48,
    fontFamily: "InterRegular",
  },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    marginBottom: 15,
  },
  dateInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    height: 48,
    justifyContent: "center",
  },
  attachmentBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    width: "90%",
    marginBottom: 20,
  },
  submitButton: {
    width: "90%",
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "InterSemiBold",
  },
  sectionContainer: {
    width: "90%",
    marginBottom: 20,
  },
  sectionTitle: {
    fontFamily: "InterSemiBold",
    fontSize: 20,
    marginBottom: 10,
    color: "#121417",
  },
  requestRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  requestLabel: {
    fontFamily: "InterSemiBold",
    fontSize: 16,
    color: "#121417",
    marginTop:"5%"
  },
  requestStatus: {
    fontFamily: "InterRegular",
    fontSize: 16,
    color: "#121417",
     marginTop:"5%"
  },
  subText: {
    color: "#61758A",
    fontFamily: "InterRegular",
    fontSize: 14,
    marginBottom: 5,
    marginTop:"1%"
  },
});
