import { Pressable, Text } from "react-native";

export default function CourseAction({ onPress }) {
  return (
    <Pressable onPress={onPress} className="items-center rounded-full bg-blue-600 py-4 active:opacity-80">
      <Text className="font-bold text-white">Continue lesson</Text>
    </Pressable>
  );
}
