import { Text, View } from "react-native";

const CustomText = ({ primaryText, secondaryText }) => {
  return (
    <View className="justify-center items-center w-full px-6 gap-4 ">
      <Text className="text-zinc-700 font-bold text-3xl">{primaryText}</Text>
      <Text className="text-gray-400 font-normal text-lg text-center">
        {secondaryText}
      </Text>
    </View>
  );
};

export default CustomText;
