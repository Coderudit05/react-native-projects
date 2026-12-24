import { Pressable, Text } from "react-native";

export default function ActionButton({ title, onPress }) {
  return (
    <Pressable onPress={onPress} className="items-center rounded-xl bg-indigo-600 py-3 active:bg-indigo-800">
      <Text className="font-bold text-white">{title}</Text>
    </Pressable>
  );
}
