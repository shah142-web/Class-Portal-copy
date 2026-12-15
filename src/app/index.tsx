import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  Platform,
} from "react-native";

import { useRouter, Stack } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function CreatePassword() {
  const router = useRouter();

  const [cnic, setCnic] = useState("");
  const [dob, setDob] = useState<Date | null>(null);
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  function handleSubmit() {
    if (!/^\d{13}$/.test(cnic)) {
      Alert.alert("Error", "Please enter a valid 13 digit CNIC");
      return;
    }

    if (!dob) {
      Alert.alert("Error", "Please select your DOB");
      return;
    }

    if (password.trim() === "") {
      Alert.alert("Error", "Please enter your password");
      return;
    }

    Alert.alert(
      "Success",
      "Password Created Successfully",
      [{ text: "OK", onPress: () => router.push("/login") }]
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{ uri: "https://www.saylaniit.com/assets/sit-logo.png" }}
          style={styles.logoImage}
          resizeMode="contain"
        />

        {/* TABS */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, styles.inactiveTab]}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.tabTextInactive}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, styles.activeTab]}
          >
            <Text style={styles.tabTextActive}>
              Create Password
            </Text>
          </TouchableOpacity>
        </View>

        {/* MAIN CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Create a Password
          </Text>

          <Text style={styles.cardDesc}>
            Kindly provide the CNIC number and DOB used during SIT course registration.
          </Text>

          {/* CNIC */}
          <Text style={styles.label}>CNIC *</Text>

          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              value={cnic}
              onChangeText={(text) =>
                setCnic(text.replace(/[^0-9]/g, "").slice(0, 13))
              }
              keyboardType="numeric"
              maxLength={13}
              placeholder="Enter CNIC"
              placeholderTextColor="#777"
            />
          </View>

          {/* DOB */}
          <Text style={styles.label}>DOB *</Text>

          <TouchableOpacity
            style={styles.inputBox}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.dobText}>
              {dob ? dob.toLocaleDateString("en-GB") : "Select Date of Birth"}
            </Text>

            <Text style={styles.dropdownIcon}>⌄</Text>
          </TouchableOpacity>

          {showDatePicker && (
            <View>
              <DateTimePicker
                value={dob || new Date(2000, 0, 1)}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                maximumDate={new Date()}
                onChange={(event, selectedDate) => {
                  if (event.type === "set" && selectedDate) {
                    setDob(selectedDate);
                  }

                  if (Platform.OS === "android" || event.type === "dismissed") {
                    setShowDatePicker(false);
                  }
                }}
              />

              {Platform.OS === "ios" && (
                <TouchableOpacity
                  onPress={() => setShowDatePicker(false)}
                >
                  <Text style={styles.doneText}>Done</Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* PASSWORD */}
          <Text style={styles.label}>Password *</Text>

          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPass}
              placeholder="Enter Password"
              placeholderTextColor="#777"
            />

            <TouchableOpacity
              onPress={() => setShowPass(!showPass)}
            >
              <Text style={styles.eyeIcon}>
                {showPass ? "🙈" : "👁️"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* SUBMIT */}
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSubmit}
          >
            <Text style={styles.submitText}>SUBMIT</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    padding: 18,
    paddingTop: 50,
  },

  logoImage: {
    width: 300,
    height: 90,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 5,
  },

  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#1E1E1E",
    borderRadius: 10,
    padding: 4,
    marginTop: 22,
    marginBottom: 16,
  },

  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  activeTab: {
    backgroundColor: "#000000",
  },

  inactiveTab: {
    backgroundColor: "transparent",
  },

  tabTextActive: {
    color: "white",
    fontSize: 17,
    fontWeight: "500",
  },

  tabTextInactive: {
    color: "#8A8A8A",
    fontSize: 17,
  },

  card: {
    backgroundColor: "#161616",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#2A2A2A",
    padding: 22,
    paddingBottom: 30,
  },

  cardTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },

  cardDesc: {
    fontSize: 16,
    color: "#8A8A8A",
    marginTop: 8,
    lineHeight: 22,
  },

  label: {
    fontSize: 17,
    color: "white",
    marginTop: 22,
    marginBottom: 8,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#000000",
    borderWidth: 1,
    borderColor: "#2E2E2E",
    borderRadius: 8,
    paddingHorizontal: 14,
    height: 52,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: "white",
  },

  dobText: {
    flex: 1,
    color: "white",
    fontSize: 16,
  },

  dropdownIcon: {
    color: "white",
    fontSize: 22,
  },

  eyeIcon: {
    fontSize: 18,
    opacity: 0.8,
  },

  doneText: {
    color: "#4A90E2",
    fontSize: 17,
    textAlign: "right",
    padding: 12,
  },

  submitBtn: {
    backgroundColor: "#1E4F9A",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 26,
  },

  submitText: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
    letterSpacing: 1,
  },
});
