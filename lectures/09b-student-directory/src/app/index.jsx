import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 justify-center gap-3 bg-slate-900 p-6">
      <Link href="/students" asChild>
        <Pressable className="items-center rounded-xl bg-blue-600 py-4 active:opacity-80">
          <Text className="text-lg font-bold text-white">All students</Text>
        </Pressable>
      </Link>
      <Link href="/students?course=React Native" asChild>
        <Pressable className="items-center rounded-xl border border-blue-400 py-4 active:opacity-80">
          <Text className="text-lg font-bold text-blue-300">Only React Native</Text>
        </Pressable>
      </Link>
    </View>
  );
}
