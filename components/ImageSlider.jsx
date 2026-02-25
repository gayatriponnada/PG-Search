import { View } from "react-native";
import { cssInterop } from "nativewind";
import { Image } from "expo-image";

cssInterop(Image, {
  className: {
    target: "style",
  },
});

const ImageSlider = ({ src }) => {
  return (
    <View className="items-center">
      <Image
        source={src}
        className="w-72 h-72"
        contentFit="contain"
      />
    </View>
  );
};

export default ImageSlider;