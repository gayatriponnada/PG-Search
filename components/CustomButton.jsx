import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";

const CustomButton = () => {
  const onPressFunction = () => {
    console.log("Pressed");
  };
  return (
    <Pressable
      onPress={onPressFunction}
      className="flex-row  items-center gap-2 rounded-lg bg-blue-400 py-2 px-4  "
    >
      <Text className="text-white font-semibold text-lg">Next</Text>
      <Ionicons name="arrow-forward" color={"white"} size={18} />
    </Pressable>
  );
};

export default CustomButton;
