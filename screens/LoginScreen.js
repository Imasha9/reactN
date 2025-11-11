import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { useFonts } from "expo-font";
import { Feather } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
    InterRegular: require("../assets/fonts/Inter-Regular.otf"),
    InterMedium: require("../assets/fonts/Inter-Medium.otf"),
    InterBlack: require("../assets/fonts/Inter-Black.otf"),
    InterLight: require("../assets/fonts/inter-light.ttf"),
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);
  const [remember, setRemember] = useState(false);

  if (!fontsLoaded) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* === Logo === */}
      <Image source={require("../assets/log.png")} style={styles.logoAbsolute} />

      {/* === HR-365 text === */}
      <View style={styles.hrWrapper}>
        <Text style={styles.hrText}>HR-</Text>
        <Text style={styles.numText}>365</Text>
      </View>

      {/* === Sign-in title text === */}
      <View style={styles.signInTextWrapper}>
        <Text style={styles.signInText}>Sign in to your {'\n'}account</Text>
      </View>

      {/* === Subtitle text === */}
      <Text style={styles.subText}>Enter your email and password to log in</Text>

      {/* === Input Fields Container === */}
      <View style={styles.inputsWrapper}>
        {/* === Email === */}
        <Text style={styles.emailLabel}>Email</Text>
        <View style={styles.emailInputContainer}>
          <TextInput
            placeholder="Pasindu@gmail.com"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* === Password === */}
        <Text style={styles.passwordLabel}>Password</Text>
        <View style={styles.passwordInputContainer}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            style={styles.passwordInput}
            secureTextEntry={secureText}
          />
          <TouchableOpacity
            onPress={() => setSecureText(!secureText)}
            style={styles.eyeIcon}
          >
            <Feather
              name={secureText ? "eye-off" : "eye"}
              size={20}
              color="#444"
            />
          </TouchableOpacity>
        </View>

        {/* === Remember Me + Forgot Password === */}
        <View style={styles.row}>
          <View style={styles.rememberRow}>
            <TouchableOpacity onPress={() => setRemember(!remember)}>
              <View
                style={[
                  styles.checkbox,
                  remember && {
                    backgroundColor: "#2563EB",
                    justifyContent: "center",
                    alignItems: "center",
                  },
                ]}
              >
                {remember && <Feather name="check" size={14} color="#fff" />}
              </View>
            </TouchableOpacity>

            <Text style={styles.rememberText}>Remember me</Text>
          </View>

          <TouchableOpacity>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {/* === Login Button === */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate("Dashboard")}
        >
          <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>

        {/* === Divider (OR) Centered === */}
        <View style={styles.dividerLine} />
        <Text style={styles.orText}>Or</Text>

        {/* === Social Buttons === */}
        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={require("../assets/Google.png")}
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={require("../assets/microsoft.png")}
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Continue with Microsoft</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 30,
    alignItems: "center",
  },

  logoAbsolute: {
    position: "absolute",
    top: 105,
    left: 139,
    width: 55,
    height: 55,
    resizeMode: "contain",
  },

  hrWrapper: {
    position: "absolute",
    top: 118,
    left: 210,
    flexDirection: "row",
  },
  hrText: {
    fontFamily: "InterBlack",
    fontSize: 18,
    color: "#052D87",
  },
  numText: {
    fontFamily: "InterLight",
    fontSize: 18,
    color: "#052D87",
  },

  signInTextWrapper: {
    position: "absolute",
    top: 222,
    left: 56,
    width: 250.28,
    justifyContent: "center",
  },
  signInText: {
    fontFamily: "InterMedium",
    fontWeight: "500",
    fontSize: 32,
    lineHeight: 41.6,
    color: "#1A1C1E",
  },

  subText: {
    position: "absolute",
    top: 317,
    left: 56,
    fontFamily: "InterMedium",
    fontSize: 16,
    color: "#6C7278",
  },

  inputsWrapper: {
    marginTop: 370,
    alignItems: "center",
    width: "100%",
  },

  emailLabel: {
    fontFamily: "InterMedium",
    fontSize: 16,
    color: "#9F9B9B",
    alignSelf: "flex-start",
    marginLeft: 10,
    marginBottom: 5,
  },
  emailInputContainer: {
    width: 322,
    height: 35,
    borderRadius: 7.65,
    borderWidth: 0.77,
    borderColor: "#C4C4C4",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    elevation: 2,
    marginBottom: 15,
  },

  passwordLabel: {
    fontFamily: "InterMedium",
    fontSize: 16,
    color: "#9F9B9B",
    alignSelf: "flex-start",
    marginLeft: 10,
    marginBottom: 5,
  },
  passwordInputContainer: {
    width: 322,
    height: 35,
    borderRadius: 7.65,
    borderWidth: 0.77,
    borderColor: "#C4C4C4",
    backgroundColor: "#fff",
    justifyContent: "center",
    paddingHorizontal: 10,
    elevation: 2,
    alignItems: "center",
    marginBottom: 10,
  },

  input: {
    fontSize: 12,
    fontFamily: "InterRegular",
    color: "#1A1C1E",
    width: 266.92,
    height: 16,
    letterSpacing: -0.001,
  },

  
  passwordInput: {
    fontSize: 12,
    fontFamily: "InterRegular",
    color: "#1A1C1E",
    width: 250,
    height: 16,
    letterSpacing: -0.001,
    paddingRight: 30,
  },

  eyeIcon: {
    position: "absolute",
    right: 15,
    top: 7,
    width: 26,
    height: 22,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: 310,
    marginVertical: 10,
  },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "#C4C4C4",
    borderRadius: 4,
  },
  rememberText: {
    marginLeft: 8,
    fontSize: 12,
    color: "#6C7278",
    fontFamily: "InterRegular",
  },

  forgotText: {
    color: "#2563EB",
    fontSize: 14,
    fontFamily: "InterMedium",
  },

  loginButton: {
    width: 248,
    height: 45,
    backgroundColor: "#000000",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  loginText: {
    color: "#FFFFFF",
    fontFamily: "InterMedium",
    fontWeight: "500",
    fontSize: 16,
  },

  dividerLine: {
    color: "#EDF1F3",
    width: 310,
    height: 1,
    backgroundColor: "#C4C4C4",
    marginTop: 20,
  },

  orText: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 8,
    fontSize: 14,
    color: "#6C7278",
    fontFamily: "InterRegular",
    marginTop: -10,
  },

  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    width: 286,
    height: 50,
    backgroundColor: "#FFFFFF",
    borderWidth: 0.77,
    borderColor: "#EFF076",
    borderRadius: 7.65,
    paddingHorizontal: 15,
    marginTop: 15,
    elevation: 2,
  },
  socialIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
    resizeMode: "contain",
  },
  socialButtonText: {
    fontFamily: "InterSemiBold",
    fontSize: 14,
    color: "#1A1C1E",
  },
});
