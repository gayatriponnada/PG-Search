import {  View } from "react-native";
import ImageSlider from "../../components/ImageSlider";
import CustomText from "../../components/CustomText";
const src = require("../../assets/images/boarding-images/slide1-image.png");

const Slide1 = () => {
  return (
    <View>
      <ImageSlider src={src} />
      <CustomText
        primaryText={"Find PGs Near You"}
        secondaryText={
          "Discover verified and affordable PG accommodations near your preferred location."
        }
      />
    </View>
  );
};

export default Slide1;

