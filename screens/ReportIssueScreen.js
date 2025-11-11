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
import * as DocumentPicker from "expo-document-picker";
import { useFonts } from "expo-font";
import BottomNavigation from "../components/BottomNavigation";

export default function ReportIssueScreen({ navigation }) {
  const [asset, setAsset] = useState("");
  const [issueType, setIssueType] = useState("");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState("");
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  const [fontsLoaded] = useFonts({
    InterSemiBold: require("../assets/fonts/Inter-SemiBold.otf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
  });

  if (!fontsLoaded) return null;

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
    setAsset("");
    setIssueType("");
    setDescription("");
    setAttachment("");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report Issue</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Asset Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Asset</Text>
          <TextInput
            style={styles.inputBox}
            placeholder="Enter Asset Name"
            placeholderTextColor="#9CA3AF"
            value={asset}
            onChangeText={setAsset}
          />
        </View>

        {/* Issue Type */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Issue Type</Text>
          <RNPickerSelect
            placeholder={{ label: "Select Issue Type", value: null, color: "#121417" }}
            value={issueType}
            onValueChange={setIssueType}
            items={[
              { label: "Hardware", value: "Hardware" },
              { label: "Software", value: "Software" },
              { label: "Other", value: "Other" },
            ]}
            style={{
              inputIOS: { ...styles.inputBox, color: issueType ? "#000" : "#121417" },
              inputAndroid: { ...styles.inputBox, color: issueType ? "#000" : "#121417" },
              iconContainer: { top: 15, right: 12 },
              placeholder: { color: "#121417", fontFamily: "InterRegular", fontSize: 16 },
            }}
            useNativeAndroidPickerStyle={false}
            Icon={() => <Feather name="chevron-down" size={20} color="gray" />}
          />
        </View>

        {/* Description */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.inputBox, { height: 120, textAlignVertical: "top" }]}
            placeholder="Enter Description"
            placeholderTextColor="#9CA3AF"
            value={description}
            onChangeText={setDescription}
            multiline
          />
        </View>

        {/* Upload Media */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Upload Media</Text>
          <TouchableOpacity style={styles.uploadBox} onPress={handleAttachment}>
            <View style={styles.uploadContent}>
              <Feather name="cloud" size={30} color="#2563EB" />
              <Feather name="arrow-up" size={24} color="#2563EB" style={{ marginTop: -10 }} />
            </View>
            <Text style={styles.uploadText}>{attachment || "Upload Photos or Videos"}</Text>
            <Text style={styles.subText}>Supported formats: jpg, png, mp4</Text>
          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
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
  closeButton: { position: "absolute", top: 15, right: 15 },
  iconContainer: { marginBottom: 20 },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },
  successText: { fontSize: 18, fontFamily: "InterSemiBold", color: "#121417", marginBottom: 5, textAlign: "center" },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: Platform.OS === "ios" ? 50 : 30,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "#F9FAFB",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backButton: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontFamily: "InterSemiBold", fontSize: 20, marginLeft: 10, color: "#000" },
  scrollContent: { paddingVertical: 20, alignItems: "center", paddingBottom: "30%" },
  inputContainer: { width: "90%", marginBottom: 20 },
  label: { fontFamily: "InterSemiBold", fontSize: 16, color: "#000", marginBottom: 8 },
  inputBox: {
    backgroundColor: "#F0F2F5",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    fontSize: 16,
    fontFamily: "InterRegular",
    color: "#000",
  },
  uploadBox: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingVertical: 30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0F2F5",
  },
  uploadContent: { flexDirection: "row", alignItems: "center" },
  uploadText: { fontFamily: "InterRegular", fontSize: 16, color: "#121417", marginTop: 10 },
  subText: { fontFamily: "InterRegular", fontSize: 12, color: "#6B7280", marginTop: 4 },
  submitButton: {
    width: "90%",
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  submitText: { color: "#fff", fontSize: 16, fontFamily: "InterSemiBold" },
});
