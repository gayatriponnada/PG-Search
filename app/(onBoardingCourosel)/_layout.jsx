import { Stack } from "expo-router";

const StackLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="Slide1" options={{ headerShown: false }} />
    </Stack>
  );
};

export default StackLayout;

