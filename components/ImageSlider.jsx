import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";

const ImageSlider = ({ src }) => {
  return (
    <View style={styles.imageContainer}>
      <Image source={src} style={styles.image} />;
    </View>
  );
};

export default ImageSlider;

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,                // Take full screen
    justifyContent: "center", // Vertical center
    alignItems: "center",     // Horizontal center
  },

  image: {
    width: 300,
    height: 500,
  },
});
