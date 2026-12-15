import React, { useCallback, useState } from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

export default function Quiz() {

  const router = useRouter();
  const { width } = useWindowDimensions();

  const [profileImage, setProfileImage] =
    useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadImage = async () => {
        try {
          const image =
            await AsyncStorage.getItem("profileImage");

          if (active) {
            setProfileImage(image);
          }
        } catch (error) {
          console.log(error);
        }
      };

      loadImage();

      return () => {
        active = false;
      };
    }, [])
  );

  const information = [
    "Once started, quizzes must be completed in one session",
    "Switching tabs or leaving the window will be recorded",
    "Ensure you have a stable internet connection",
    "The quiz will open in fullscreen mode",
  ];

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        backgroundColor="#151515"
        barStyle="light-content"
      />

      {/* HEADER */}

      <View style={styles.header}>

        <View style={styles.profileCircle}>

          {profileImage ? (
            <Image
              source={{ uri: profileImage }}
              style={styles.profileImage}
            />
          ) : (
            <Ionicons
              name="person"
              size={25}
              color="#AAAAAA"
            />
          )}

        </View>

        <TouchableOpacity style={styles.sunButton}>
          <Ionicons
            name="sunny-outline"
            size={24}
            color="#AAAAAA"
          />
        </TouchableOpacity>

      </View>

      {/* PAGE CONTENT */}

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: width * 0.0434 },
        ]}
      >

        {/* IMPORTANT INFORMATION */}

        <View style={styles.informationBox}>

          <View style={styles.informationHeading}>

            <Ionicons
              name="warning-outline"
              size={23}
              color="#E0E0E0"
            />

            <Text style={styles.headingText}>
              Important Information
            </Text>

          </View>

          <View style={styles.bulletContainer}>

            {information.map((item, index) => (
              <View
                key={index}
                style={styles.bulletRow}
              >

                <Text style={styles.dot}>•</Text>

                <Text style={styles.bullet}>
                  {item}
                </Text>

              </View>
            ))}

          </View>

        </View>

        {/* NO ACTIVE QUIZZES */}

        <View style={styles.noQuizBox}>

          <Text style={styles.noQuizTitle}>
            No active quizzes available
          </Text>

          <Text style={styles.noQuizSubtitle}>
            Check back later for upcoming assessments
          </Text>

        </View>

        {/* INSTRUCTOR MESSAGE */}

        <Text style={styles.instructorText}>
          Contact your instructor if you have any issues{"\n"}
          accessing your quizzes.
        </Text>

      </ScrollView>

      {/* BOTTOM NAVIGATION */}

      <View style={styles.bottomBar}>

        {/* HOME */}

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/home")}
        >
          <Ionicons
            name="home-outline"
            size={25}
            color="#92949E"
          />

          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        {/* DASHBOARD */}

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/dashboard")}
        >
          <Ionicons
            name="grid-outline"
            size={25}
            color="#92949E"
          />

          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>

        {/* QUIZ */}

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/quiz")}
        >
          <View style={styles.activeIcon}>
            <Ionicons
              name="school-outline"
              size={28}
              color="white"
            />
          </View>

          <Text style={styles.activeText}>Quiz</Text>
        </TouchableOpacity>

        {/* PROGRESS */}

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/progress")}
        >
          <Ionicons
            name="book-outline"
            size={25}
            color="#92949E"
          />

          <Text style={styles.navText}>Progress</Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#151515",
  },

  // HEADER

  header: {
    height: 60,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 25,
    backgroundColor: "#292929",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },

  profileImage: {
    width: "100%",
    height: "100%",
  },

  sunButton: {
    width: 39,
    height: 39,
    borderWidth: 1,
    borderColor: "#353535",
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
  },

  // CONTENT

  scroll: {
    flex: 1,
  },

  content: {
    paddingTop: 45,
    paddingBottom: 25,
  },

  // INFORMATION BOX

  informationBox: {
    width: "100%",
    minHeight: 233,
    backgroundColor: "#222124",
    borderWidth: 1,
    borderColor: "#383838",
    borderRadius: 9,
    paddingHorizontal: 18,
    paddingVertical: 15,
  },

  informationHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginBottom: 7,
  },

  headingText: {
    color: "#EEEEF0",
    fontSize: 19,
    fontWeight: "400",
  },

  bulletContainer: {
    paddingLeft: 13,
  },

  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 5,
  },

  dot: {
    color: "#99999F",
    fontSize: 16,
    marginRight: 8,
    lineHeight: 21,
  },

  bullet: {
    color: "#99999F",
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },

  // NO QUIZ BOX

  noQuizBox: {
    width: "100%",
    height: 131,
    backgroundColor: "#222124",
    borderRadius: 12,
    marginTop: 26,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },

  noQuizTitle: {
    color: "#99999F",
    fontSize: 19,
    textAlign: "center",
    marginBottom: 14,
  },

  noQuizSubtitle: {
    color: "#99999F",
    fontSize: 16,
    textAlign: "center",
  },

  // INSTRUCTOR MESSAGE

  instructorText: {
    color: "#99999F",
    fontSize: 16,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 25,
  },

  // NAVIGATION

  bottomBar: {
    height: 65,
    backgroundColor: "#222124",
    borderTopWidth: 1,
    borderTopColor: "#383838",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 5,
  },

  navItem: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  navText: {
    color: "#D0D0D4",
    fontSize: 12,
  },

  activeIcon: {
    width: 39,
    height: 39,
    borderRadius: 25,
    backgroundColor: "#3475ED",
    alignItems: "center",
    justifyContent: "center",
  },

  activeText: {
    color: "#FFFFFF",
    fontSize: 12,
  },

});
