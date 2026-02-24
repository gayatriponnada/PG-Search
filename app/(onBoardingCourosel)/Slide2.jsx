import { View } from "react-native";
import ImageSlider from "../../components/ImageSlider";
const src = require("../../assets/images/boarding-images/slide1-image.png");

const Slide2 = () => {
  return (
    <View>
      <ImageSlider src={src} />
    </View>
  );
};

export default Slide2;
