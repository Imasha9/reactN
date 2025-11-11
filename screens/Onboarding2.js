import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useFonts } from "expo-font";

export default function Onboarding2({ navigation, currentStep = 2 }) {
  const [fontsLoaded] = useFonts({
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
  });

  if (!fontsLoaded) return null;

  const steps = [1, 2];

  return (
    <View style={styles.container}>
      {/* 1. Image */}
      <Image source={require("../assets/ob2.png")} style={styles.image} />

      {/* 2. Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Smart{"\n"}Organization</Text>
      </View>

      {/* 3. Paragraph */}
      <View style={styles.paragraphContainer}>
        <Text style={styles.paragraph}>
          Manage your tasks and finance with ease
        </Text>
      </View>

      {/* 4 & 5. Step Indicator + Button Centered */}
      <View style={styles.bottomContainer}>
        {/* Step Indicator */}
        <View style={styles.stepContainer}>
          {steps.map((step, index) => (
            <View
              key={step}
              style={[
                styles.stepRect,
                step === currentStep ? styles.activeRect : styles.inactiveRect,
                index !== steps.length - 1 && { marginRight: 19 },
              ]}
            />
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("LoginScreen")}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },

  // 1. Image
  image: {
    width: 441,
    height: 350,
    marginTop: 136,
    resizeMode: "contain",
  },

  // 2. Title
  titleContainer: {
    position: "absolute",
    top: 522,
    left: 57,
    right: 57, 
  },
  title: {
    fontFamily: "PoppinsBold",
    fontWeight: "700",
    fontSize: 32,
    lineHeight: 40, 
    color: "#000000",
  },

  // 3. Paragraph
  paragraphContainer: {
    position: "absolute",
    top: 631,
    left: 57,
    right: 57,
  },
  paragraph: {
    fontFamily: "InterRegular",
    fontWeight: "400",
    fontSize: 15,
    lineHeight: 22, 
    color: "#000000",
  },

  // 4 & 5. Bottom Container
  bottomContainer: {
    position: "absolute",
    top: 711,
    left: 0,
    right: 0,
    alignItems: "center",
  },

  stepContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  stepRect: {
    height: 10,
    borderRadius: 7,
  },
  activeRect: {
    backgroundColor: "#2563EB",
    width: 20,
  },
  inactiveRect: {
    backgroundColor: "#C4C4C4",
    width: 11,
  },

  button: {
    backgroundColor: "#000000",
    width: 174,
    height: 45,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});
