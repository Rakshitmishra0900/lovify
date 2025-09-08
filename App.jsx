import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import BottomOverlay from "./BottomOverlay";

const { height, width } = Dimensions.get("window");

// Heights
const GREY_HEIGHT = height * 0.31;   // 30%
const YELLOW_HEIGHT = height * 0.75; // 75%
const OVERLAP = height * 0.043;       // 5%

export default function SplitOverlapScreen(props) {
  const { leftScore = 8, rightScore = 10 } = props;
  return (
    // Title
    <View style={styles.container}>
      <View style={styles.titleWrapper}>
        <Text style={styles.title}>Dance & Romance</Text>
      </View>

      {/* Grey top block */}
      <View style={[styles.greySection, { height: GREY_HEIGHT }]} />

      {/* Small yellow card (BEHIND yellow section) */}
      <View style={styles.yellowLine} />

      {/* Cards (will be overlapped by yellow section) */}
      {/*card 1*/}
      <View style={styles.cardRow}>
        <View style={[styles.card, { backgroundColor: "#FBEAA6" }]}>
          <View style={styles.circle} />
          <View style={[styles.scoreBadge, { backgroundColor: "#ff345d" }]}>
            <Text style={styles.scoreText}>{leftScore}</Text>
          </View>

          {/* <Text style={styles.cardText}>Card 1</Text> */}
        </View>


        {/* card 2 */}
        <View style={[styles.card, { backgroundColor: "#C4C4C4" }]}>
          <View style={styles.circle}></View>
          <View style={[styles.scoreBadge, { backgroundColor: "#1c1f38" }]}>
            <Text style={styles.scoreText}>{rightScore}</Text>
          </View>
        </View>
      </View>

      {/* Big yellow block (ABOVE everything, overlaps cards) */}
      <View
        style={[
          styles.yellowSection,
          {
            top: GREY_HEIGHT - OVERLAP,
            height: YELLOW_HEIGHT,
          },
        ]}
      />

      <BottomOverlay
        bottomTitle="Checkout what Shalini guessed wrong ?"
        unlockText="Unlock"
        watchAdText="Watch an Ad"
        onUnlockPress={() => console.log("Unlock pressed")}
        onWatchAdPress={() => console.log("Watch Ad pressed")}
      />

    </View>
  );
}
// overlay component



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  // Title fixed at very top, centered
  titleWrapper: {
    position: "absolute",
    top: 10,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },

  // Grey top block
  greySection: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#C4C4C4",
    zIndex: 1,
  },

  // Small yellow card (goes behind yellowSection)
  yellowLine: {
    position: "absolute",
    top: GREY_HEIGHT - OVERLAP - 50,
    width: 250,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#FBEAA6",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },

  // Cards
  cardRow: {
    position: "absolute",
    top: 65,
    flexDirection: "row",
    width: "100%",
    zIndex: 2,
  },

  card: {

    height: 180,
    width: 200,

    borderRadius: 48,
    justifyContent: "center",
    alignItems: "center",

  },

  

  // Big yellow block component
  yellowSection: {
    position: "absolute",
    top: 1,
    left: 0,
    right: 0,
    backgroundColor: "#FBEAA6",
    zIndex: 3, // 👈 now above cards
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  // profile pic view
  circle: {
    width: 80,
    height: 80,
    borderRadius: 100,
    backgroundColor: "#FF5733", 
    marginBottom: 10,
  },
  scoreBadge: {
    marginTop: 5,
    height: 35,
    width: 35,
    alignItems: "center",
    borderRadius: 8,
    justifyContent: "center",
  },

  scoreText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    alignItems:"center",
    
  },

});
