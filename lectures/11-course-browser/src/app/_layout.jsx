import { Stack } from "expo-router";
import "../../global.css";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#4338ca" },
        headerTintColor: "#ffffff",
      }}
    >
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="courses" options={{ headerShown: false }} />
      <Stack.Screen name="feedback" options={{ title: "Feedback", presentation: "modal" }} />
    </Stack>
  );
}
