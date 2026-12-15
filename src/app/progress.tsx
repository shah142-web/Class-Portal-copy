import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

export default function Progress() {

  const router = useRouter();

  const [profileImage, setProfileImage] =
    useState<string | null>(null);

  useEffect(() => {
    const loadImage = async () => {
      const image = await AsyncStorage.getItem("profileImage");
      setProfileImage(image);
    };

    loadImage();
  }, []);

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
              size={27}
              color="#AAAAAA"
            />
          )}
        </View>

        <View style={styles.headerRight}>

          <View style={styles.sunButton}>
            <Ionicons
              name="sunny-outline"
              size={27}
              color="#AAAAAA"
            />
          </View>

          <View style={styles.feedbackButton}>
            <Ionicons
              name="chatbox-ellipses-outline"
              size={24}
              color="#EEEEEE"
            />
            <Text style={styles.feedbackText}>
              Feedback
            </Text>
          </View>

        </View>

      </View>

      {/* PROGRESS CARDS */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* TOTAL TOPICS */}

        <View style={styles.card}>

          <View>
            <Text style={styles.number}>0</Text>

            <Text style={styles.cardTitle}>
              Total Topics
            </Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons
              name="book-outline"
              size={34}
              color="#00A879"
            />
          </View>

        </View>

        {/* COMPLETED TOPICS */}

        <View style={styles.card}>

          <View>
            <Text style={styles.number}>0</Text>

            <Text style={styles.cardTitle}>
              Completed Topics
            </Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons
              name="school-outline"
              size={36}
              color="#8538ED"
            />
          </View>

        </View>

        {/* PENDING TOPICS */}

        <View style={styles.card}>

          <View>
            <Text style={styles.number}>0</Text>

            <Text style={styles.cardTitle}>
              Pending Topics
            </Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons
              name="time-outline"
              size={36}
              color="#F04455"
            />
          </View>

        </View>

      </ScrollView>

      {/* BOTTOM NAVBAR */}

      <View style={styles.bottomBar}>

        {/* HOME */}

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/home")}
        >
          <Ionicons
            name="home-outline"
            size={27}
            color="#92949E"
          />

          <Text style={styles.navText}>
            Home
          </Text>
        </TouchableOpacity>

        {/* DASHBOARD */}

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/dashboard")}
        >
          <Ionicons
            name="grid-outline"
            size={27}
            color="#92949E"
          />

          <Text style={styles.navText}>
            Dashboard
          </Text>
        </TouchableOpacity>

        {/* QUIZ */}

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/quiz")}
        >
          <Ionicons
            name="school-outline"
            size={27}
            color="#92949E"
          />

          <Text style={styles.navText}>
            Quiz
          </Text>
        </TouchableOpacity>

        {/* PROGRESS */}

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/progress")}
        >
          <View style={styles.activeIcon}>
            <Ionicons
              name="book-outline"
              size={29}
              color="white"
            />
          </View>

          <Text style={styles.activeText}>
            Progress
          </Text>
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

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  sunButton: {
    width: 39,
    height: 39,
    borderWidth: 1,
    borderColor: "#353535",
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  feedbackButton: {
    height: 39,
    paddingHorizontal: 12,
    backgroundColor: "#292929",
    borderWidth: 1,
    borderColor: "#383838",
    borderRadius: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  feedbackText: {
    color: "#EEEEEE",
    fontSize: 15,
  },

  // CARDS

  content: {
    paddingHorizontal: 17,
    paddingTop: 26,
    paddingBottom: 25,
  },

  card: {
    width: "100%",
    height: 94,
    backgroundColor: "#222124",
    borderWidth: 1,
    borderColor: "#383838",
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  number: {
    color: "#EEEEEE",
    fontSize: 21,
    marginBottom: 8,
  },

  cardTitle: {
    color: "#EEEEEE",
    fontSize: 16,
  },

  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 25,
    backgroundColor: "#292929",
    alignItems: "center",
    justifyContent: "center",
  },

  // NAVBAR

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
    gap: 4,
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
