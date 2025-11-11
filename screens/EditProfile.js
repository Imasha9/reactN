import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Platform,
  Alert,
} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import * as ImagePicker from "expo-image-picker";
import BottomNavigation from "../components/BottomNavigation";
import CountryPicker from "react-native-country-picker-modal";
import RNPickerSelect from "react-native-picker-select";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function EditProfileScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("LK");
  const [callingCode, setCallingCode] = useState("94");
  const [gender, setGender] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");

  const [profileImage, setProfileImage] = useState(require("../assets/Ellipse 6.png"));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [fontsLoaded] = useFonts({
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
    InterMedium: require("../assets/fonts/Inter-Medium.otf"),
    InterBlack: require("../assets/fonts/Inter-Black.otf"),
    InterLight: require("../assets/fonts/inter-light.ttf"),
    InterSemiBold: require("../assets/fonts/Inter-SemiBold.otf"),
  });
  if (!fontsLoaded) return null;

  const onSelectCountry = (country) => {
    setCountryCode(country.cca2);
    setCallingCode(country.callingCode[0]);
  };

  const handleSave = () => {
    navigation.navigate("Profile"); 
  };

  const formatDate = (date) => {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    return `${day < 10 ? "0" + day : day}/${month < 10 ? "0" + month : month}/${year}`;
  };

  // Function to pick image from gallery or camera
  const pickImage = async () => {
    const options = ["Camera", "Gallery", "Cancel"];
    Alert.alert(
      "Select Image",
      "Choose camera or gallery",
      [
        {
          text: "Camera",
          onPress: async () => {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== "granted") {
              alert("Camera permission is required!");
              return;
            }
            const result = await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.7,
            });
            if (!result.canceled) setProfileImage({ uri: result.assets[0].uri });
          },
        },
        {
          text: "Gallery",
          onPress: async () => {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== "granted") {
              alert("Gallery permission is required!");
              return;
            }
            const result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.7,
            });
            if (!result.canceled) setProfileImage({ uri: result.assets[0].uri });
          },
        },
        { text: "Cancel", style: "cancel" },
      ],
      { cancelable: true }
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
          <Feather name="arrow-left" size={24} color="#000" />
          <Text style={styles.headerTitle}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Form */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Image */}
        <View style={styles.profileImageContainer}>
          <View style={styles.imageOutline}>
            <Image source={profileImage} style={styles.profileImage} />
            <TouchableOpacity style={styles.changeIcon} onPress={pickImage}>
              <Feather name="camera" size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Full Name */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.inputUniform}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Full Name"
          />
        </View>

        {/* Age */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.inputUniform}
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
            placeholder="Age"
          />
        </View>

        {/* Date of Birth */}
        <View style={styles.inputContainer}>
          <TouchableOpacity
            style={styles.iconInputUniform}
            onPress={() => setShowDatePicker(true)}
          >
            <Feather
              name="calendar"
              size={20}
              color="#2563EB"
              style={{ marginRight: 8 }}
            />
            <Text style={[styles.inputInsideIcon, { paddingVertical: 12 }]}>
              {dob || "Date of Birth"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Date Picker */}
        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="spinner"
            maximumDate={new Date()}
            onChange={(event, date) => {
              if (date) {
                setSelectedDate(date);
                setDob(formatDate(date));
              }
              setShowDatePicker(false);
            }}
          />
        )}

        {/* Email */}
        <View style={styles.inputContainer}>
          <View style={styles.iconInputUniform}>
            <MaterialIcons
              name="email"
              size={20}
              color="#2563EB"
              style={{ marginRight: 8 }}
            />
            <TextInput
              style={styles.inputInsideIcon}
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              keyboardType="email-address"
            />
          </View>
        </View>

        {/* Phone Number */}
        <View style={styles.inputContainer}>
          <View style={styles.iconInputUniform}>
            <CountryPicker
              countryCode={countryCode}
              withFlag
              withCallingCode
              withFilter
              onSelect={onSelectCountry}
              containerButtonStyle={{ marginRight: 8 }}
            />
            <Text style={styles.callingCode}>+{callingCode}</Text>
            <TextInput
              style={[styles.inputInsideIcon, { flex: 1, marginLeft: 8 }]}
              value={phone}
              onChangeText={setPhone}
              placeholder="Phone Number"
              keyboardType="phone-pad"
            />
          </View>
        </View>

        {/* Gender */}
        <View style={styles.inputContainer}>
          <RNPickerSelect
            placeholder={{ label: "Select Gender", value: null }}
            value={gender}
            onValueChange={setGender}
            items={[
              { label: "Male", value: "Male" },
              { label: "Female", value: "Female" },
              { label: "Other", value: "Other" },
            ]}
            style={{
              ...pickerSelectStyles,
              inputIOS: styles.inputUniform,
              inputAndroid: styles.inputUniform,
              iconContainer: { top: 15, right: 12 },
            }}
            useNativeAndroidPickerStyle={false}
            Icon={() => <Feather name="chevron-down" size={20} color="gray" />}
          />
        </View>

        {/* Marital Status */}
        <View style={styles.inputContainer}>
          <RNPickerSelect
            placeholder={{ label: "Select Marital Status", value: null }}
            value={maritalStatus}
            onValueChange={setMaritalStatus}
            items={[
              { label: "Single", value: "Single" },
              { label: "Married", value: "Married" },
              { label: "Divorced", value: "Divorced" },
            ]}
            style={{
              ...pickerSelectStyles,
              inputIOS: styles.inputUniform,
              inputAndroid: styles.inputUniform,
              iconContainer: { top: 15, right: 12 },
            }}
            useNativeAndroidPickerStyle={false}
            Icon={() => <Feather name="chevron-down" size={20} color="gray" />}
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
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
    fontSize: 18,
    marginLeft: 10,
    color: "#000",
  },
  scrollContent: { alignItems: "center", paddingVertical: 20, paddingBottom: "30%" },
  profileImageContainer: { marginBottom: 20 },
  imageOutline: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  profileImage: { width: 110, height: 110, borderRadius: 55 },
  changeIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#2563EB",
    padding: 6,
    borderRadius: 20,
  },
  inputContainer: { width: "90%", marginBottom: 15 },
  inputUniform: {
    fontSize: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    color: "#000",
    height: 48,
  },
  iconInputUniform: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  inputInsideIcon: {
    flex: 1,
    fontSize: 14,
    color: "#000",
    paddingVertical: 0,
  },
  callingCode: { fontSize: 14, marginRight: 8 },
  saveButton: {
    width: "90%",
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  saveText: { color: "#fff", fontSize: 16, fontFamily: "InterSemiBold" },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {},
  inputAndroid: {},
});
