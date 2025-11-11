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

export default function ResignationScreen({ navigation }) {
  const [resignationDate, setResignationDate] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [attachment, setAttachment] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [successModalVisible, setSuccessModalVisible] = useState(false);
  const [exitChecklist, setExitChecklist] = useState({
    handover: false,
    clearance: false,
    survey: false,
  });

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
    setResignationDate("");
    setReason("");
    setNotes("");
    setAttachment("");
    setExitChecklist({ handover: false, clearance: false, survey: false });
  };

  return (
    <View style={styles.mainContainer}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#000" />
          <Text style={styles.headerTitle}>Resignation</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Resignation Date */}
        <TouchableOpacity
          style={styles.inputContainerRow}
          onPress={() => setShowDatePicker(true)}
        >
          <Text
            style={{
              color: resignationDate ? "#000" : "#121417",
              fontFamily: "InterRegular",
              fontSize: 16,
            }}
          >
            {resignationDate || "Resignation Date"}
          </Text>
          <Feather name="calendar" size={20} color="#6B7280" />
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="spinner"
            onChange={(event, date) => {
              if (date) setResignationDate(formatDate(date));
              setShowDatePicker(false);
            }}
          />
        )}

        {/* Reason Dropdown */}
        <View style={styles.inputContainer}>
          <RNPickerSelect
            placeholder={{ label: "Select Reason", value: null }}
            value={reason}
            onValueChange={setReason}
            items={[
              { label: "Personal Reasons", value: "Personal Reasons" },
              { label: "Better Opportunity", value: "Better Opportunity" },
              { label: "Relocation", value: "Relocation" },
              { label: "Health Issues", value: "Health Issues" },
            ]}
            style={{
              inputIOS: {
                fontSize: 16,
                fontFamily: "InterRegular",
                color: reason ? "#000" : "#121417",
              },
              inputAndroid: {
                fontSize: 16,
                fontFamily: "InterRegular",
                color: reason ? "#000" : "#121417",
              },
              iconContainer: { top: 15, right: 12 },
            }}
            useNativeAndroidPickerStyle={false}
            Icon={() => <Feather name="chevron-down" size={20} color="gray" />}
          />
        </View>

        {/* Notes */}
        <View style={styles.notesContainer}>
          <TextInput
            style={styles.notesInput}
            placeholder="Enter Notes (Optional)"
            placeholderTextColor="#121417"
            value={notes}
            onChangeText={setNotes}
            multiline
          />
        </View>

        {/* Exit Documents (Redesigned) */}
        <Text style={styles.sectionTitle}>Exit Documents</Text>
        <View style={styles.exitDocumentBox}>
          <Feather name="upload-cloud" size={40} color="#2563EB" style={{ marginBottom: 10 }} />
          <Text style={styles.uploadText}>Select your files and drag & drop</Text>
          <Text style={styles.fileTypeText}>.png, .pdf, .jpg, .docx accepted</Text>

          {attachment ? (
            <Text style={styles.fileName} numberOfLines={1}>
              Selected File: {attachment}
            </Text>
          ) : null}

          <TouchableOpacity style={styles.uploadButton} onPress={handleAttachment}>
            <Text style={styles.uploadButtonText}>Upload File</Text>
          </TouchableOpacity>
        </View>

        {/* Exit Checklist */}
        <Text style={styles.sectionTitle}>Exit Checklist</Text>
        <View style={styles.checklistContainer}>
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() =>
              setExitChecklist({ ...exitChecklist, handover: !exitChecklist.handover })
            }
          >
            <Feather
              name={exitChecklist.handover ? "check-square" : "square"}
              size={20}
              color="#2563EB"
            />
            <Text style={styles.checkboxLabel}>Clear Handover</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() =>
              setExitChecklist({ ...exitChecklist, clearance: !exitChecklist.clearance })
            }
          >
            <Feather
              name={exitChecklist.clearance ? "check-square" : "square"}
              size={20}
              color="#2563EB"
            />
            <Text style={styles.checkboxLabel}>Finance Clearance</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() =>
              setExitChecklist({ ...exitChecklist, survey: !exitChecklist.survey })
            }
          >
            <Feather
              name={exitChecklist.survey ? "check-square" : "square"}
              size={20}
              color="#2563EB"
            />
            <Text style={styles.checkboxLabel}>Exit Survey</Text>
          </TouchableOpacity>
        </View>

        {/* Service Letter */}
        <Text style={styles.sectionTitle}>Service Letter</Text>
        <Text style={styles.subText}>
          Your Service Letter will be available for download once your resignation is approved.
        </Text>
        <View style={styles.documentIconContainer}>
          <Feather name="file-text" size={70} color="#2563EB" />
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit Resignation</Text>
        </TouchableOpacity>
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
              style={modalStyles.closeIcon}
              onPress={() => setSuccessModalVisible(false)}
            >
              <Feather name="x" size={26} color="#6B7280" />
            </TouchableOpacity>
            <View style={modalStyles.iconContainer}>
              <View style={modalStyles.checkCircle}>
                <Feather name="check" size={48} color="#fff" />
              </View>
            </View>
            <Text style={modalStyles.successText}>Successful</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Modal Styles
const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "75%",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 40,
    alignItems: "center",
    position: "relative",
  },
  closeIcon: { position: "absolute", top: 12, right: 12, padding: 6 },
  iconContainer: { marginBottom: 20 },
  checkCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },
  successText: {
    fontSize: 18,
    fontFamily: "InterSemiBold",
    color: "#121417",
    textAlign: "center",
  },
});

// Main Styles
const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: "#fff" },
  headerContainer: {
    paddingTop: Platform.OS === "ios" ? 50 : 30,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "#F9FAFB",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backButton: { flexDirection: "row", alignItems: "center" },
  headerTitle: {
    fontFamily: "InterSemiBold",
    fontSize: 20,
    marginLeft: 10,
    color: "#1E293B",
  },
  scrollContent: { alignItems: "center", paddingVertical: 20, paddingBottom: 120 },
  inputContainer: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    justifyContent: "center",
  },
  inputContainerRow: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  notesContainer: { width: "90%", marginBottom: 15 },
  notesInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
    textAlignVertical: "top",
    fontFamily: "InterRegular",
    fontSize: 16,
  },
  sectionTitle: {
    width: "90%",
    fontFamily: "InterSemiBold",
    fontSize: 18,
    color: "#121417",
    marginBottom: 5,
  },
  subText: {
    width: "90%",
    color: "#64748B",
    fontFamily: "InterRegular",
    fontSize: 14,
    marginBottom: 10,
  },
  exitDocumentBox: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingVertical: 25,
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F9FAFB",
  },
  uploadText: {
    fontSize: 14,
    color: "#121417",
    fontFamily: "InterRegular",
    marginBottom: 5,
  },
  fileTypeText: {
    fontSize: 8,
    color: "#6B7280",
    fontFamily: "InterRegular",
    marginBottom: 12,
  },
  uploadButton: {
    backgroundColor: "#2563EB",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  uploadButtonText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "InterSemiBold",
  },
  fileName: {
    fontFamily: "InterRegular",
    fontSize: 12,
    color: "#2563EB",
    marginBottom: 10,
  },
  checklistContainer: { width: "90%", marginBottom: 20 },
  checkboxRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  checkboxLabel: {
    fontFamily: "InterRegular",
    fontSize: 16,
    color: "#121417",
    marginLeft: 8,
  },
  documentIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 15,
  },
  submitButton: {
    width: "90%",
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: { color: "#fff", fontSize: 16, fontFamily: "InterSemiBold" },
});
