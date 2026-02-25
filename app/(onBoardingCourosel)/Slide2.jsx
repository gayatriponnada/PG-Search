import { View } from "react-native";
import CustomButton from "../../components/CustomButton";
import CustomText from "../../components/CustomText";
import ImageSlider from "../../components/ImageSlider";
const src = require("../../assets/images/boarding-images/slide2-image.png");

const Slide2 = () => {
  return (
    <View className="flex-1 justify-center items-center gap-16">
      <View>
      <ImageSlider src={src} />
      <CustomText
        primaryText={"Find PGs Near You"}
        secondaryText={
          "Discover verified and affordable PG accommodations near your preferred location."
        }
      />
      </View>
      <CustomButton />
    </View>
  );
};

export default Slide2;
