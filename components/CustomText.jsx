import { StyleSheet, Text, View } from "react-native";

const CustomText = ({ primaryText, secondaryText }) => {
  return (
    <View>
      <Text style={styles.primaryText}>{primaryText}</Text>
      <Text style={styles.secondaryText}>{secondaryText}</Text>
    </View>
  );
};

export default CustomText;

const styles = StyleSheet.create({
  primaryText: {
    color: "#6b7584",
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  secondaryText: {
    color: "#a8a8ae",
    fontWeight: "200",
    letterSpacing: 0.5,
  },
});
