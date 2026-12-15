import React, { useState, useCallback } from "react";

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

type ProfileData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  gender: string;
  dob: string;
  qualification: string;
  cnic: string;
};

const defaultProfile: ProfileData = {
  name: "HALEEMA",
  email: "haleemashah142@gmail.com",
  phone: "03412417754",
  address: "Nobi Building Flat 603 Near Nabi Baksh Thank Ramswami",
  gender: "Female",
  dob: "January 3, 2009",
  qualification: "Matric",
  cnic: "4230174551948",
};

export default function Profile() {

  const router = useRouter();

  const [profile, setProfile] =
    useState<ProfileData>(defaultProfile);

  const [editData, setEditData] =
    useState<ProfileData>(defaultProfile);

  const [profileImage, setProfileImage] =
    useState<string | null>(null);

  const [editVisible, setEditVisible] = useState(false);

  // Load Profile

  useFocusEffect(
    useCallback(() => {

      let active = true;

      const loadProfile = async () => {
        try {
          const savedData =
            await AsyncStorage.getItem("profileData");

          const savedImage =
            await AsyncStorage.getItem("profileImage");

          if (active) {
            if (savedData) {
              setProfile({
                ...defaultProfile,
                ...JSON.parse(savedData),
              });
            }

            setProfileImage(savedImage);
          }

        } catch (error) {
          console.log(error);
        }
      };

      loadProfile();

      return () => {
        active = false;
      };

    }, [])
  );

  // Open Edit Profile

  const openEditProfile = () => {
    setEditData({ ...profile });
    setEditVisible(true);
  };

  // Update Input

  const updateField = (
    field: keyof ProfileData,
    value: string
  ) => {
    setEditData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Save Profile

  const saveProfile = async () => {

    if (
      !editData.name.trim() ||
      !editData.email.trim() ||
      !editData.phone.trim()
    ) {
      Alert.alert(
        "Required Fields",
        "Name, Email and Phone are required."
      );
      return;
    }

    try {
      await AsyncStorage.setItem(
        "profileData",
        JSON.stringify(editData)
      );

      setProfile({ ...editData });
      setEditVisible(false);

      Alert.alert(
        "Success",
        "Profile updated successfully!"
      );

    } catch (error) {
      Alert.alert("Error", "Profile could not be saved.");
    }
  };

  // Information Item

  const InfoItem = ({
    label,
    value,
  }: {
    label: string;
    value: string;
  }) => (
    <View style={styles.infoBlock}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>
        {value || "Not added"}
      </Text>
    </View>
  );

  // Edit Input

  const EditInput = ({
    label,
    field,
    multiline = false,
  }: {
    label: string;
    field: keyof ProfileData;
    multiline?: boolean;
  }) => (
    <View style={styles.inputGroup}>

      <Text style={styles.inputLabel}>{label}</Text>

      <TextInput
        style={[
          styles.input,
          multiline && styles.multilineInput,
        ]}
        value={editData[field]}
        onChangeText={(value) =>
          updateField(field, value)
        }
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
        placeholder={`Enter ${label}`}
        placeholderTextColor="#777780"
      />

    </View>
  );

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar

      />

      {/* HEADER */}

      <View style={styles.topHeader}>

        <TouchableOpacity
          style={styles.smallProfile}
          onPress={() => router.push("/profile")}
        >
          {profileImage ? (
            <Image
              source={{ uri :"profile" }}
              style={styles.smallProfileImage}
            />
          ) : (
            <Ionicons
              name="person"
              size={25}
              color="#AAAAAA"
            />
          )}
        </TouchableOpacity>

        <View style={styles.headerActions}>

          <TouchableOpacity style={styles.themeButton}>
            <Ionicons
              name="sunny-outline"
              size={23}
              color="#AAAAAA"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.feedbackButton}>
            <Ionicons
              name="chatbox-outline"
              size={20}
              color="white"
            />
            <Text style={styles.feedbackText}>
              Feedback
            </Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* MAIN PROFILE */}

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* SAYLANI BANNER IMAGE */}

        <Image
          source={{
            uri: "PASTE_YOUR_SAYLANI_IMAGE_LINK_HERE",
          }}
          style={styles.bannerImage}
          resizeMode="cover"
        />

        {/* PROFILE PICTURE */}

        <View style={styles.avatarContainer}>

          <View style={styles.avatarBorder}>

            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                style={styles.largeProfileImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.emptyAvatar}>
                <Ionicons
                  name="person"
                  size={60}
                  color="#AAAAAA"
                />
              </View>
            )}

          </View>

        </View>

        {/* NAME */}

        <View style={styles.nameSection}>

          <Text style={styles.profileName}>
            {profile.name}
          </Text>

          <View style={styles.studentBadge}>
            <Text style={styles.studentText}>
              Student
            </Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={openEditProfile}
          >
            <Ionicons
              name="create-outline"
              size={17}
              color="white"
            />

            <Text style={styles.editButtonText}>
              Edit Profile
            </Text>
          </TouchableOpacity>

        </View>

        {/* CONTACT INFO */}

        <View style={styles.infoCard}>

          <View style={styles.cardHeading}>
            <Ionicons
              name="mail-outline"
              size={24}
              color="#3475ED"
            />
            <Text style={styles.cardTitle}>
              Contact Info
            </Text>
          </View>

          <InfoItem
            label="Email"
            value={profile.email}
          />

          <InfoItem
            label="Phone"
            value={profile.phone}
          />

          <InfoItem
            label="Address"
            value={profile.address}
          />

        </View>

        {/* PERSONAL INFORMATION */}

        <View style={styles.infoCard}>

          <View style={styles.cardHeading}>
            <Ionicons
              name="person-outline"
              size={24}
              color="#3475ED"
            />
            <Text style={styles.cardTitle}>
              Personal Information
            </Text>
          </View>

          <InfoItem
            label="Gender"
            value={profile.gender}
          />

          <InfoItem
            label="Date of Birth"
            value={profile.dob}
          />

          <InfoItem
            label="Last Qualification"
            value={profile.qualification}
          />

          <InfoItem
            label="CNIC"
            value={profile.cnic}
          />

        </View>

        {/* ENROLLED COURSES */}

        <View style={styles.infoCard}>

          <View style={styles.courseHeading}>

            <View style={styles.cardHeading}>
              <Ionicons
                name="book-outline"
                size={24}
                color="#3475ED"
              />

              <Text style={styles.cardTitle}>
                Enrolled Courses
              </Text>
            </View>

            <View style={styles.courseCount}>
              <Text style={styles.countText}>1</Text>
            </View>

          </View>

          <View style={styles.enrolledCourse}>

            <Text style={styles.enrolledCourseName}>
              Mobile App Development (React Native)
            </Text>

            <View style={styles.enrolledBadge}>
              <Text style={styles.enrolledText}>
                ENROLLED
              </Text>
            </View>

          </View>

        </View>

        {/* LOGOUT */}

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() =>
            Alert.alert(
              "Logout",
              "Are you sure you want to logout?"
            )
          }
        >
          <Ionicons
            name="log-out-outline"
            size={24}
            color="white"
          />

          <Text style={styles.logoutText}>
            Logout
          </Text>
        </TouchableOpacity>

      </ScrollView>

      {/* BOTTOM NAVIGATION */}

      <View style={styles.bottomBar}>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.push("/home")}
        >
          <Ionicons
            name="home-outline"
            size={27}
            color="#A7A7B0"
          />

          <Text style={styles.homeText}>
            Home
          </Text>
        </TouchableOpacity>

      </View>

      {/* EDIT PROFILE MODAL */}

      <Modal
        visible={editVisible}
        animationType="slide"
        onRequestClose={() => setEditVisible(false)}
      >

        <SafeAreaView style={styles.modalContainer}>

          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={
              Platform.OS === "ios" ? "padding" : undefined
            }
          >

            <View style={styles.modalHeader}>

              <TouchableOpacity
                onPress={() => setEditVisible(false)}
              >
                <Ionicons
                  name="arrow-back"
                  size={27}
                  color="white"
                />
              </TouchableOpacity>

              <Text style={styles.modalTitle}>
                Edit Profile
              </Text>

              <View style={{ width: 27 }} />

            </View>

            <ScrollView
              contentContainerStyle={styles.formContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >

              <Text style={styles.formHeading}>
                Personal Details
              </Text>

              <EditInput
                label="Full Name"
                field="name"
              />

              <EditInput
                label="Email Address"
                field="email"
              />

              <EditInput
                label="Phone Number"
                field="phone"
              />

              <EditInput
                label="Address"
                field="address"
                multiline
              />

              <EditInput
                label="Gender"
                field="gender"
              />

              <EditInput
                label="Date of Birth"
                field="dob"
              />

              <EditInput
                label="Last Qualification"
                field="qualification"
              />

              <EditInput
                label="CNIC"
                field="cnic"
              />

              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveProfile}
              >
                <Ionicons
                  name="checkmark-circle-outline"
                  size={22}
                  color="white"
                />

                <Text style={styles.saveButtonText}>
                  Save Changes
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setEditVisible(false)}
              >
                <Text style={styles.cancelText}>
                  Cancel
                </Text>
              </TouchableOpacity>

            </ScrollView>

          </KeyboardAvoidingView>

        </SafeAreaView>

      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#151515",
  },

  // HEADER

  topHeader: {
    height: 90,
    paddingHorizontal: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  smallProfile: {
    width: 44,
    height: 44,
    borderRadius: 25,
    backgroundColor: "#292929",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },

  smallProfileImage: {
    width: "100%",
    height: "100%",
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  themeButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#353535",
    alignItems: "center",
    justifyContent: "center",
  },

  feedbackButton: {
    height: 40,
    paddingHorizontal: 14,
    backgroundColor: "#292929",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#444444",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  feedbackText: {
    color: "white",
    fontSize: 16,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 25,
  },

  // BANNER IMAGE

  bannerImage: {
    width: "100%",
    height: 190,
    borderRadius: 12,
  },

  // PROFILE PICTURE

  avatarContainer: {
    marginTop: -50,
    marginLeft: 16,
    alignItems: "flex-start",
  },

  avatarBorder: {
    width: 116,
    height: 116,
    borderRadius: 65,
    borderWidth: 5,
    borderColor: "#414141",
    backgroundColor: "#292929",
    overflow: "hidden",
  },

  largeProfileImage: {
    width: "100%",
    height: "100%",
  },

  emptyAvatar: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  // NAME

  nameSection: {
    marginTop: 30,
    paddingHorizontal: 16,
  },

  profileName: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },

  studentBadge: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#414141",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: 10,
  },

  studentText: {
    color: "#C8D0DA",
    fontSize: 14,
    fontWeight: "bold",
  },

  editButton: {
    alignSelf: "flex-end",
    height: 46,
    paddingHorizontal: 19,
    backgroundColor: "#3475ED",
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 20,
    marginBottom: 38,
  },

  editButtonText: {
    color: "white",
    fontSize: 15,
  },

  // INFORMATION CARDS

  infoCard: {
    backgroundColor: "#222124",
    borderWidth: 1,
    borderColor: "#383838",
    borderRadius: 17,
    padding: 20,
    marginBottom: 24,
  },

  cardHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 26,
  },

  cardTitle: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },

  infoBlock: {
    marginBottom: 26,
  },

  infoLabel: {
    color: "#858B9B",
    fontSize: 16,
    marginBottom: 10,
  },

  infoValue: {
    color: "#D4D5DC",
    fontSize: 18,
    lineHeight: 25,
  },

  // COURSES

  courseHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  courseCount: {
    width: 38,
    height: 38,
    borderRadius: 25,
    backgroundColor: "#29282D",
    alignItems: "center",
    justifyContent: "center",
  },

  countText: {
    color: "#3475ED",
    fontSize: 17,
  },

  enrolledCourse: {
    backgroundColor: "#20283B",
    borderLeftWidth: 5,
    borderLeftColor: "#3475ED",
    padding: 16,
    marginTop: 4,
  },

  enrolledCourseName: {
    color: "#B9C2D3",
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 15,
  },

  enrolledBadge: {
    alignSelf: "flex-start",
    borderWidth: 1.5,
    borderColor: "#278BC4",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  enrolledText: {
    color: "#58A8DF",
    fontSize: 13,
  },

  // LOGOUT

  logoutButton: {
    height: 55,
    backgroundColor: "#E32323",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 15,
  },

  logoutText: {
    color: "white",
    fontSize: 18,
  },

  // BOTTOM NAVIGATION

  bottomBar: {
    height: 65,
    backgroundColor: "#222124",
    borderTopWidth: 1,
    borderColor: "#383838",
    alignItems: "center",
    justifyContent: "center",
  },

  homeButton: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  homeText: {
    color: "#DDDDDD",
    fontSize: 12,
  },

  // EDIT MODAL

  modalContainer: {
    flex: 1,
    backgroundColor: "#151515",
  },

  modalHeader: {
    height: 65,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#383838",
  },

  modalTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  formContent: {
    padding: 20,
    paddingBottom: 40,
  },

  formHeading: {
    color: "white",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 25,
  },

  inputGroup: {
    marginBottom: 20,
  },

  inputLabel: {
    color: "#A8AAB5",
    fontSize: 15,
    marginBottom: 9,
  },

  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: "#414141",
    backgroundColor: "#222124",
    borderRadius: 10,
    paddingHorizontal: 14,
    color: "white",
    fontSize: 16,
  },

  multilineInput: {
    minHeight: 85,
    paddingTop: 12,
  },

  saveButton: {
    height: 54,
    backgroundColor: "#3475ED",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
    marginTop: 15,
  },

  saveButtonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },

  cancelButton: {
    height: 50,
    borderWidth: 1,
    borderColor: "#414141",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },

  cancelText: {
    color: "#DDDDDD",
    fontSize: 16,
  },

});
