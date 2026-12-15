import React, { useState, useCallback } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";

import { useRouter, useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Dashboard() {

  const router = useRouter();

  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Profile Image

  useFocusEffect(
    useCallback(() => {
      let active = true;

      AsyncStorage.getItem("profileImage")
        .then((image) => {
          if (active) {
            setProfileImage(image);
          }
        })
        .catch(() => {
          if (active) {
            setProfileImage(null);
          }
        });

      return () => {
        active = false;
      };
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>

  

      {/* Header */}

      <View style={styles.topRow}>

        <TouchableOpacity
          style={styles.profileCircle}
          onPress={() => router.push("/profile")}
        >
          {profileImage ? (
            <Image
              source={{ uri: profileImage }}
              style={styles.profileImage}
              resizeMode="cover"
            />
          ) : (
            <Ionicons
              name="person"
              size={28}
              color="#AAAAAA"
            />
          )}
        </TouchableOpacity>

        <View style={styles.topButtons}>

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
              size={21}
              color="white"
            />
            <Text style={styles.feedbackText}>Feedback</Text>
          </TouchableOpacity>

        </View>

      </View>

      {/* Dashboard Content */}

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Attendance */}

        <View style={styles.statCard}>

          <View>
            <Text style={styles.statNumber}>17/19</Text>
            <Text style={styles.statTitle}>Attendance</Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons
              name="time-outline"
              size={30}
              color="#00B889"
            />
          </View>

        </View>

        {/* Assignment */}

        <View style={styles.statCard}>

          <View>
            <Text style={styles.statNumber}>3/6</Text>
            <Text style={styles.statTitle}>Assignment</Text>
          </View>

          <View style={styles.iconCircle}>
            <Ionicons
              name="school-outline"
              size={31}
              color="#933CF0"
            />
          </View>

        </View>

        {/* Mobile App Course */}

        <View style={styles.courseCard}>

          {/* Blue Header */}

          <View style={styles.cardHeader}>

            <View style={styles.courseTitleRow}>

              <Text
                style={styles.courseTitle}
                numberOfLines={1}
              >
                Mobile App...
              </Text>

              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  ENROLLED
                </Text>
              </View>

            </View>

            {/* Timing 1 */}

            <View style={styles.scheduleBox}>
              <Text style={styles.scheduleText}>
                Tue 11:00 AM - 01:00 PM
              </Text>
            </View>

            {/* Timing 2 */}

            <View style={styles.scheduleBox}>
              <Text style={styles.scheduleText}>
                Thu 11:00 AM - 01:00 PM
              </Text>
            </View>

          </View>

          {/* Course Details */}

          <View style={styles.cardBody}>

            <View style={styles.progressRow}>

              <Text style={styles.grayText}>Progress</Text>

              <Text style={styles.grayText}>
                0% Completed
              </Text>

            </View>

            <View style={styles.progressBackground} />

            {/* Batch and Roll */}

            <View style={styles.infoRow}>

              <View style={styles.infoItem}>
                <Ionicons
                  name="grid-outline"
                  size={23}
                  color="#A3A5AF"
                />
                <Text style={styles.infoText}>Batch: 2</Text>
              </View>

              <View style={styles.infoItem}>
                <Ionicons
                  name="ribbon-outline"
                  size={24}
                  color="#A3A5AF"
                />
                <Text style={styles.infoText}>
                  Roll: 923669
                </Text>
              </View>

            </View>

            {/* Campus and City */}

            <View style={styles.infoRow}>

              <View style={styles.infoItem}>
                <Ionicons
                  name="location"
                  size={17}
                  color="#A3A5AF"
                />
                <Text style={styles.infoText}>
                  Campus: Aliab...
                </Text>
              </View>

              <View style={styles.infoItem}>
                <Ionicons
                  name="location-outline"
                  size={24}
                  color="#A3A5AF"
                />
                <Text style={styles.infoText}>
                  City: Karachi
                </Text>
              </View>

            </View>

          </View>

        </View>

      </ScrollView>

      {/* Bottom Navigation */}

      <View style={styles.bottomBar}>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/home")}
        >
          <Ionicons name="home-outline" size={25} color="#A7A7B0" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          activeOpacity={1}
        >
          <View style={styles.activeIcon}>
            <Ionicons name="grid-outline" size={27} color="white" />
          </View>
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>

    
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/quiz")}
        >
          <Ionicons name="school-outline" size={25} color="#A7A7B0" />
          <Text style={styles.navText}>Quiz</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/progress")}
        >
          <Ionicons name="book-outline" size={25} color="#A7A7B0" />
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

  topRow: {
    height: 90,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
  },

  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 25,
    backgroundColor: "#252525",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  profileImage: {
    width: "100%",
    height: "100%",
  },

  topButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  themeButton: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: "#353535",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  feedbackButton: {
    height: 40,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    backgroundColor: "#292929",
    borderWidth: 1,
    borderColor: "#444444",
    borderRadius: 8,
  },

  feedbackText: {
    color: "white",
    fontSize: 16,
  },

  content: {
    flex: 1,
  },

  scrollContent: {
    paddingTop: 20,
    paddingBottom: 20,
  },

  statCard: {
    height: 94,
    marginHorizontal: 18,
    marginBottom: 18,
    paddingHorizontal: 18,
    backgroundColor: "#222124",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#414141",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  statNumber: {
    color: "white",
    fontSize: 22,
    marginBottom: 7,
  },

  statTitle: {
    color: "#D0CFD5",
    fontSize: 16,
  },

  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 30,
    backgroundColor: "#29282B",
    alignItems: "center",
    justifyContent: "center",
  },

  courseCard: {
    marginHorizontal: 18,
    backgroundColor: "#222124",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#414141",
    overflow: "hidden",
  },

  cardHeader: {
    height: 153,
    backgroundColor: "#20283B",
    paddingHorizontal: 27,
    paddingTop: 25,
  },

  courseTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 18,
  },

  courseTitle: {
    flex: 1,
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
  },

  badge: {
    borderWidth: 1.5,
    borderColor: "#278BC4",
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },

  badgeText: {
    color: "#58A8DF",
    fontSize: 12,
  },

  // Grey background removed from timing boxes

  scheduleBox: {
    alignSelf: "flex-start",
    backgroundColor: "transparent",
    borderWidth: 0,
    paddingHorizontal: 11,
    paddingVertical: 5,
    marginBottom: 7,
  },

  scheduleText: {
    color: "#D0CFD5",
    fontSize: 14,
  },

  cardBody: {
    paddingHorizontal: 26,
    paddingTop: 12,
    paddingBottom: 12,
  },

  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  grayText: {
    color: "#B2B2BD",
    fontSize: 16,
  },

  progressBackground: {
    height: 7,
    backgroundColor: "#303030",
    borderRadius: 10,
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },

  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  infoText: {
    color: "#D0CFD5",
    fontSize: 15,
  },

  bottomBar: {
    height: 66,
    backgroundColor: "#222124",
    borderTopWidth: 1,
    borderColor: "#383838",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 3,
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  activeIcon: {
    width: 39,
    height: 39,
    borderRadius: 25,
    backgroundColor: "#3475ED",
    justifyContent: "center",
    alignItems: "center",
  },

  navText: {
    color: "#DDDDDD",
    fontSize: 11,
    textAlign: "center",
  },

});
