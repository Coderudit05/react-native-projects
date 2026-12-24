import { Link, Stack, usePathname } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function NotFoundScreen() {
  const pathname = usePathname();

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white p-6">
      <Stack.Screen options={{ title: "Page not found" }} />
      <Text className="text-6xl font-extrabold text-indigo-600">404</Text>
      <Text className="text-center text-lg text-slate-700">Nothing lives at {pathname}</Text>
      <Link href="/" replace asChild>
        <Pressable className="rounded-xl bg-indigo-600 px-6 py-3 active:opacity-80">
          <Text className="font-bold text-white">Back to home</Text>
        </Pressable>
      </Link>
    </View>
  );
}
