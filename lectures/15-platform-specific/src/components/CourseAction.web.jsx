import { Pressable, Text, View } from "react-native";

export default function CourseAction({ onPress }) {
  return (
    <View className="flex-row items-center justify-between rounded-lg border border-slate-300 p-4">
      <Text className="text-slate-600">You are reading on the web</Text>
      <Pressable onPress={onPress} className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-800">
        <Text className="font-bold text-white">Continue lesson</Text>
      </Pressable>
    </View>
  );
}
