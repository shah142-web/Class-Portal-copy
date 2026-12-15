import React, { useState, useCallback } from "react";

import {
  View,
  Text,
  TextInput,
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

export default function Home() {

  const router = useRouter();

  const [profileImage, setProfileImage] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem("profileImage").then((image) => {
        setProfileImage(image);
      });
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>

      

      {/* Main Content */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Profile and Top Buttons */}

        <View style={styles.topRow}>

          <View style={styles.profileCircle}>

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

          </View>

          <View style={styles.topButtons}>

            <TouchableOpacity style={styles.themeButton}>
              <Ionicons
                name="sunny-outline"
                size={22}
                color="#AAAAAA"
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.feedbackButton}>
              <Ionicons
                name="chatbox-outline"
                size={19}
                color="white"
              />
              <Text style={styles.feedbackText}>
                Feedback
              </Text>
            </TouchableOpacity>

          </View>

        </View>

        {/* Search Row */}

        <View style={styles.searchRow}>

          <View style={styles.searchBox}>

            <TextInput
              placeholder="Search Course"
              placeholderTextColor="#85858D"
              style={styles.searchInput}
            />

            <Ionicons
              name="search-outline"
              size={22}
              color="#8794B4"
            />

          </View>

          <TouchableOpacity style={styles.enrolledBox}>

            <Text style={styles.enrolledText}>
              ENROLLED
            </Text>

            <Ionicons
              name="chevron-down"
              size={18}
              color="#777777"
            />

          </TouchableOpacity>

        </View>

        {/* Course Card */}

        <View style={styles.card}>

          {/* Card Header */}

          <View style={styles.cardHeader}>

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

          {/* Card Body */}

          <View style={styles.cardBody}>

            {/* Progress */}

            <View style={styles.progressRow}>

              <Text style={styles.grayText}>
                Progress
              </Text>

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
                  size={20}
                  color="#A3A5AF"
                />

                <Text style={styles.infoText}>
                  Batch:  2
                </Text>
              </View>

              <View style={styles.infoItem}>
                <Ionicons
                  name="ribbon-outline"
                  size={22}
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
                  size={16}
                  color="#A3A5AF"
                />

                <Text style={styles.infoText}>
                  Campus: Aliab...
                </Text>
              </View>

              <View style={styles.infoItem}>
                <Ionicons
                  name="location-outline"
                  size={22}
                  color="#A3A5AF"
                />

                <Text style={styles.infoText}>
                  City: Karachi
                </Text>
              </View>

            </View>

            {/* View Details */}

            <TouchableOpacity
              style={styles.detailsButton}
              onPress={() => router.push("/dashboard")}
              activeOpacity={0.8}
            >

              <Ionicons
                name="cursor-outline"
                size={24}
                color="white"
              />

              <Text style={styles.detailsText}>
                View Details
              </Text>

            </TouchableOpacity>

          </View>

        </View>

      </ScrollView>

      {/* Bottom Navigation */}

      <View style={styles.bottomBar}>

        <View style={styles.homeIcon}>
          <Ionicons
            name="home-outline"
            size={26}
            color="white"
          />
        </View>

        <Text style={styles.homeText}>
          Home
        </Text>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#151515",
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 15,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    marginTop: 16,
    marginBottom: 26,
  },

  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#252525",
    borderWidth: 2,
    borderColor: "white",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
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

  searchRow: {
    flexDirection: "row",
    paddingHorizontal: 18,
    gap: 9,
    marginBottom: 18,
  },

  searchBox: {
    flex: 1,
    height: 40,
    backgroundColor: "#252326",
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#383838",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  searchInput: {
    flex: 1,
    color: "white",
    fontSize: 15,
    paddingVertical: 0,
  },

  enrolledBox: {
    width: 140,
    height: 40,
    borderWidth: 1,
    borderColor: "#393939",
    borderRadius: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },

  enrolledText: {
    color: "#AAAAAA",
    fontSize: 14,
  },

  card: {
    marginHorizontal: 18,
    backgroundColor: "#222124",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#414141",
    overflow: "hidden",
  },

  cardHeader: {
    height: 75,
    backgroundColor: "#20283B",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 27,
    gap: 8,
  },

  courseTitle: {
    color: "white",
    fontSize: 21,
    fontWeight: "bold",
    flex: 1,
  },

  badge: {
    borderWidth: 1.5,
    borderColor: "#278BC4",
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  badgeText: {
    color: "#58A8DF",
    fontSize: 12,
  },

  cardBody: {
    paddingHorizontal: 27,
    paddingVertical: 12,
  },

  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 9,
  },

  grayText: {
    color: "#B2B2BD",
    fontSize: 16,
  },

  progressBackground: {
    height: 6,
    backgroundColor: "#303030",
    borderRadius: 10,
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
  },

  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  infoText: {
    color: "#D0CFD5",
    fontSize: 15,
  },

  detailsButton: {
    height: 46,
    borderWidth: 1,
    borderColor: "#484848",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  detailsText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  bottomBar: {
    height: 66,
    backgroundColor: "#222124",
    borderTopWidth: 1,
    borderColor: "#383838",
    alignItems: "center",
    justifyContent: "center",
  },

  homeIcon: {
    width: 38,
    height: 38,
    borderRadius: 25,
    backgroundColor: "#3475ED",
    justifyContent: "center",
    alignItems: "center",
  },

  homeText: {
    color: "#DDDDDD",
    fontSize: 12,
    marginTop: 3,
  },

});
