import { Stack } from "expo-router";
import { DrawerToggleButton } from "expo-router/drawer";

export default function CoursesLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "My Courses", headerLeft: () => <DrawerToggleButton /> }}
      />
      <Stack.Screen name="lesson" options={{ title: "Lesson" }} />
    </Stack>
  );
}
