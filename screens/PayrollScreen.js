import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import BottomNavigation from "../components/BottomNavigation";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export default function PayrollScreen({ navigation }) {
  const [expandedPayslip, setExpandedPayslip] = useState("June 2025");

  const [fontsLoaded] = useFonts({
    PoppinsSemiBold: require("../assets/fonts/Poppins-SemiBold.ttf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
    InterSemiBold: require("../assets/fonts/Inter-SemiBold.otf"),
    InterMedium: require("../assets/fonts/Inter-Medium.otf"),
    InterBold: require("../assets/fonts/Inter-Bold.otf"),
  });

  if (!fontsLoaded) return null;

  // ✅ Payslip Data
  const payslipData = {
    "June 2025": {
      gross: "Rs. 160,000",
      net: "Rs. 140,000",
      earnings: [
        ["Basic Salary", "Rs. 120,000.00"],
        ["Allowances", "Rs. 20,000.00"],
        ["Incentives", "Rs. 2,500.00"],
        ["Overtime", "Rs. 3,000.00"],
      ],
      deductions: [
        ["EPF", "-Rs. 1,000.00"],
        ["ETF", "-Rs. 300.00"],
        ["PAYE", "-Rs. 400.00"],
        ["No Pay", "-Rs. 300.00"],
      ],
    },
    "May 2025": {
      gross: "Rs. 155,000",
      net: "Rs. 135,000",
      earnings: [
        ["Basic Salary", "Rs. 115,000.00"],
        ["Allowances", "Rs. 18,000.00"],
        ["Incentives", "Rs. 2,000.00"],
        ["Overtime", "Rs. 2,500.00"],
      ],
      deductions: [
        ["EPF", "-Rs. 1,000.00"],
        ["ETF", "-Rs. 300.00"],
        ["PAYE", "-Rs. 200.00"],
        ["No Pay", "-Rs. 500.00"],
      ],
    },
    "March 2025": {
      gross: "Rs. 150,000",
      net: "Rs. 130,000",
      earnings: [
        ["Basic Salary", "Rs. 110,000.00"],
        ["Allowances", "Rs. 18,000.00"],
        ["Incentives", "Rs. 1,500.00"],
        ["Overtime", "Rs. 2,000.00"],
      ],
      deductions: [
        ["EPF", "-Rs. 1,000.00"],
        ["ETF", "-Rs. 300.00"],
        ["PAYE", "-Rs. 200.00"],
        ["No Pay", "-Rs. 500.00"],
      ],
    },
  };

  // ✅ Generate & Share PDF
  const handleDownloadPayslip = async (month) => {
    try {
      const data = payslipData[month];
      if (!data) throw new Error("Payslip data not found.");

      const htmlContent = `
        <html>
          <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; color: #1E293B; }
              h1 { text-align: center; color: #2563EB; }
              h2 { margin-top: 30px; color: #111827; }
              table { width: 100%; border-collapse: collapse; margin-top: 10px; }
              th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
              .total { font-weight: bold; color: #2563EB; }
              .deduction { color: #E21414; }
            </style>
          </head>
          <body>
            <h1>PaySlip - ${month}</h1>
            <div>
              <h2>Salary Overview</h2>
              <table>
                <tr><th>Gross Pay</th><td>${data.gross}</td></tr>
                <tr><th>Net Pay</th><td class="total">${data.net}</td></tr>
              </table>
            </div>
            <div>
              <h2>Earnings</h2>
              <table>
                ${data.earnings
                  .map(([label, value]) => `<tr><th>${label}</th><td>${value}</td></tr>`)
                  .join("")}
              </table>
            </div>
            <div>
              <h2>Deductions</h2>
              <table>
                ${data.deductions
                  .map(([label, value]) => `<tr><th>${label}</th><td class="deduction">${value}</td></tr>`)
                  .join("")}
              </table>
            </div>
            <h2 style="text-align:center; margin-top:40px;">Thank you for your service!</h2>
          </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ html: htmlContent });

      if (uri) {
        await Sharing.shareAsync(uri);
      } else {
        throw new Error("Failed to create PDF file.");
      }

    } catch (error) {
      console.error("PDF Error:", error);
      Alert.alert("Error", error.message || "Failed to generate payslip.");
    }
  };

  // ✅ Payslip Cards
  const renderPayslipCard = (month) => {
    const data = payslipData[month];
    const isExpanded = expandedPayslip === month;

    return (
      <View key={month} style={{ width: "90%", marginBottom: 20 }}>
        <TouchableOpacity
          style={styles.historyCard}
          onPress={() => setExpandedPayslip(isExpanded ? null : month)}
        >
          <Text style={styles.historyText}>{month}</Text>
          <Feather
            name={isExpanded ? "chevron-up" : "chevron-right"}
            size={20}
            color="#2563EB"
          />
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.expandedCard}>
            <View style={styles.row}>
              <View style={styles.column}>
                <Text style={styles.label}>Gross Pay</Text>
                <Text style={[styles.amount, { color: "#000000" }]}>{data.gross}</Text>
              </View>
              <View style={styles.column}>
                <Text style={[styles.label, { marginLeft: "-45%" }]}>Net Pay</Text>
                <Text style={[styles.amount, { color: "#2563EB" }]}>{data.net}</Text>
              </View>
            </View>

            <Text style={[styles.salaryComponentHeader, { marginTop: 15 }]}>Salary Component</Text>

            <View style={styles.salaryCard}>
              <View style={styles.salaryRow}>
                <View>
                  {data.earnings.map(([label]) => (
                    <Text key={label} style={styles.leftLabel}>{label}</Text>
                  ))}
                </View>
                <View>
                  {data.earnings.map(([label, value]) => (
                    <Text key={label} style={styles.rightValue}>{value}</Text>
                  ))}
                </View>
              </View>

              <View style={styles.horizontalLine} />

              <View style={styles.salaryRow}>
                <View>
                  {data.deductions.map(([label]) => (
                    <Text key={label} style={styles.leftLabel}>{label}</Text>
                  ))}
                </View>
                <View>
                  {data.deductions.map(([label, value]) => (
                    <Text key={label} style={styles.rightValueRed}>{value}</Text>
                  ))}
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.downloadButton}
              onPress={() => handleDownloadPayslip(month)}
            >
              <Text style={styles.downloadText}>Download Payslip</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={22} color="#000" />
          <Text style={styles.headerTitle}>Payroll</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.historyTitle}>Payslip History</Text>
        {Object.keys(payslipData).map((month) => renderPayslipCard(month))}
      </ScrollView>

      <BottomNavigation navigation={navigation} />
    </View>
  );
}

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
  historyTitle: {
    fontFamily: "InterMedium",
    fontSize: 16,
    color: "#000000",
    width: "90%",
    marginBottom: 20,
  },
  historyCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  historyText: {
    fontFamily: "InterMedium",
    fontSize: 16,
    color: "#000000",
  },
  expandedCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
    shadowColor: "#000000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  column: { alignItems: "center", flex: 1 },
  label: {
    fontFamily: "InterMedium",
    fontSize: 12,
    color: "#9098A3",
    marginBottom: 6,
    marginLeft: "-35%",
  },
  amount: {
    fontFamily: "InterSemiBold",
    fontSize: 20,
  },
  salaryComponentHeader: {
    fontFamily: "InterMedium",
    fontSize: 16,
    color: "#000000",
    width: "100%",
    marginBottom: 10,
  },
  salaryCard: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  salaryRow: { flexDirection: "row", justifyContent: "space-between" },
  leftLabel: {
    fontFamily: "InterMedium",
    fontSize: 12,
    color: "#9098A3",
    marginBottom: 6,
  },
  rightValue: {
    fontFamily: "InterMedium",
    fontSize: 12,
    color: "#000000",
    marginBottom: 6,
    textAlign: "right",
  },
  rightValueRed: {
    fontFamily: "InterMedium",
    fontSize: 12,
    color: "#E21414",
    marginBottom: 6,
    textAlign: "right",
  },
  horizontalLine: { height: 1, backgroundColor: "#D1D5DB", marginVertical: 10 },
  downloadButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  downloadText: {
    fontFamily: "InterBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
});
