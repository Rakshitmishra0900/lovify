import React from "react";
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Image } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Feather"; // Lock icon

const { height, width } = Dimensions.get("window");

export default function BottomOverlay({
  bottomUserName = "Checkout what shalini guessed wrong ?",
  unlockText = "Unlock",
  watchAdText = "Watch an Ad",
  onUnlockPress = () => {},
  onWatchAdPress = () => {},
}) {
  return (
    <View style={styles.overlayContainer}>
      {/* Fading Gradient Background at Top of Bottom Card */}
      <LinearGradient
        colors={["transparent", "#FFF6D6", "#FFFFFF"]}
        style={styles.gradientOverlay}
        pointerEvents="none"
      />

      <View style={styles.bottomCard}>
        {/* Title */}
        <Text style={styles.bottomTitle}>{bottomUserName}</Text>

        {/* Unlock Button */}
        <TouchableOpacity style={styles.unlockButton} onPress={onUnlockPress} activeOpacity={0.8}>
          <LinearGradient
            colors={["#FAD961", "#F76B1C"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.unlockGradient}
          >
            <Icon name="lock" size={20} color="#000" style={styles.lockIcon} />
            <Text style={styles.unlockText}>{unlockText}</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* OR Text */}
        <Text style={styles.orText}>Or</Text>

        {/* Watch Ad Button */}
        <TouchableOpacity style={styles.adButton} onPress={onWatchAdPress} activeOpacity={0.8}>
          <View style={styles.adIconWrapper}>
            <Image
              source={{ uri: "https://img.icons8.com/color/48/youtube-play.png" }}
              style={styles.adIcon}
            />
          </View>
          <Text style={styles.adText}>{watchAdText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.8,
    justifyContent: "flex-end",
    alignItems: "center",
    zIndex: 4,
  },

  /** Gradient Fade at Top */
  gradientOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: height*0.39, // fade height
    zIndex: 5,
  },

  /** Bottom Card */
  bottomCard: {
    width: width,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: height * 0.45,
    alignItems: "center",
    paddingVertical: 70,
    paddingHorizontal: 20,
    zIndex: 6,
  },

  /** Title Text */
  bottomTitle: {
    fontSize: 20,
    fontWeight: "500",
    color: "#000",
    margin: 25,
    textAlign: "center",
  },

  /** Unlock Button */
  unlockButton: {
    
    width: "75%",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },

  unlockGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 8,
  },

  lockIcon: {
    marginRight: 50,
  },

  unlockText: {
    fontSize: 30,
    fontWeight: "700",
    marginRight:30,
    color: "#000",
  },

  /** OR Text */
  orText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#000",
    marginBottom: 20,
  },

  /** Watch Ad Button */
  adButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAEAEA",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
  },

  adIconWrapper: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 5,
    marginRight: 10,
  },

  adIcon: {
    width: 20,
    height: 20,
  },

  adText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },
});
