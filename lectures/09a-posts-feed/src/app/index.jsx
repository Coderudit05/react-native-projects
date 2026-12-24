import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-900">
      <Link href="/posts" asChild>
        <Pressable className="rounded-xl bg-indigo-500 px-6 py-3 active:opacity-80">
          <Text className="text-lg font-bold text-white">View campus posts</Text>
        </Pressable>
      </Link>
    </View>
  );
}
