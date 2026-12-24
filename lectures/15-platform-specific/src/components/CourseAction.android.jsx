import { Pressable, Text } from "react-native";

export default function CourseAction({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: "#14532d" }}
      className="items-center overflow-hidden rounded-lg bg-green-600 py-4"
    >
      <Text className="font-bold uppercase text-white">Continue lesson</Text>
    </Pressable>
  );
}
