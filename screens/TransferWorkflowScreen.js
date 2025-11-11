import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import RNPickerSelect from "react-native-picker-select";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function TransferWorkflowScreen({ navigation }) {
  const [transferType, setTransferType] = useState("");
  const [branch, setBranch] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === "ios");
    setDate(currentDate);
  };

  const handleSubmit = () => {
    alert("Transfer request submitted successfully!");
  };

  const handleRefresh = () => {
    alert("Status refreshed!");
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="black" />
        </TouchableOpacity>
        <Text style={styles.header}>Employee Transfer Workflow</Text>
      </View>

      <Text style={styles.subText}>
        Request and track your employee transfer details easily.
      </Text>

      {/* Transfer Form */}
      <View style={styles.card}>
        <Text style={styles.label}>Transfer Type</Text>
        <RNPickerSelect
          onValueChange={(value) => setTransferType(value)}
          placeholder={{ label: "Select Type", value: null }}
          items={[
            { label: "Permanent", value: "permanent" },
            { label: "Temporary", value: "temporary" },
          ]}
          style={pickerSelectStyles}
        />

        <Text style={styles.label}>New Department / Branch / Location</Text>
        <RNPickerSelect
          onValueChange={(value) => setBranch(value)}
          placeholder={{ label: "Select Branch", value: null }}
          items={[
            { label: "Colombo", value: "colombo" },
            { label: "Kandy", value: "kandy" },
            { label: "Galle", value: "galle" },
          ]}
          style={pickerSelectStyles}
        />

        <Text style={styles.label}>Effective Date</Text>
        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          style={styles.datePicker}
        >
          <Text style={styles.dateText}>{date.toDateString()}</Text>
          <Feather name="calendar" size={18} color="gray" />
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onChangeDate}
          />
        )}

        <Text style={styles.label}>Reason for Transfer</Text>
        <RNPickerSelect
          onValueChange={(value) => setReason(value)}
          placeholder={{ label: "Select Reason", value: null }}
          items={[
            { label: "Personal", value: "personal" },
            { label: "Family", value: "family" },
            { label: "Workload", value: "workload" },
          ]}
          style={pickerSelectStyles}
        />

        <Text style={styles.label}>Notes (Optional)</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Add any additional notes"
          value={notes}
          onChangeText={setNotes}
          multiline
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit Transfer Request</Text>
        </TouchableOpacity>
      </View>

      {/* Workflow Status Tracker */}
      <Text style={styles.sectionTitle}>Workflow Status Tracker</Text>
      <View style={styles.statusCard}>
        <Text style={styles.statusItem}>✅ Request Submitted</Text>
        <Text style={styles.statusItem}>⏳ Manager Approval - Pending</Text>
        <Text style={styles.statusItem}>⏳ Transfer Completed - Pending</Text>
      </View>

      {/* Transfer History */}
      <Text style={styles.sectionTitle}>Transfer History</Text>
      <View style={styles.historyCard}>
        <Text style={styles.historyText}>Sep 2025 | Colombo → Kandy</Text>
        <Text style={styles.approved}>Approved</Text>
      </View>
      <View style={styles.historyCard}>
        <Text style={styles.historyText}>Jun 2024 | Kandy → Galle</Text>
        <Text style={styles.rejected}>Rejected</Text>
      </View>

      {/* Buttons */}
      <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
        <Text style={styles.refreshText}>Refresh Status</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.dashboardButton}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Text style={styles.dashboardText}>Go to Dashboard</Text>
      </TouchableOpacity>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fc",
    padding: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  header: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
  },
  subText: {
    fontSize: 14,
    color: "gray",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  label: {
    fontSize: 14,
    marginTop: 10,
    marginBottom: 5,
  },
  datePicker: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 10,
  },
  dateText: {
    color: "#333",
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    minHeight: 70,
    textAlignVertical: "top",
  },
  submitButton: {
    backgroundColor: "#2f5dff",
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 18,
  },
  submitText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  statusCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 25,
    elevation: 1,
  },
  statusItem: {
    fontSize: 14,
    color: "#333",
    marginBottom: 6,
  },
  historyCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 1,
  },
  historyText: {
    fontSize: 14,
    color: "#333",
  },
  approved: {
    color: "green",
    fontWeight: "600",
  },
  rejected: {
    color: "red",
    fontWeight: "600",
  },
  refreshButton: {
    backgroundColor: "#2f5dff",
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  refreshText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "500",
  },
  dashboardButton: {
    backgroundColor: "#333",
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  dashboardText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "500",
  },
});

const pickerSelectStyles = {
  inputIOS: {
    fontSize: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    color: "black",
    marginBottom: 10,
  },
  inputAndroid: {
    fontSize: 14,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    color: "black",
    marginBottom: 10,
  },
};
