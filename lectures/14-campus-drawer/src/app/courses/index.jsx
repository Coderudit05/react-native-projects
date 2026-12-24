import { Link } from "expo-router";
import { View } from "react-native";

export default function CoursesScreen() {
  return (
    <View className="flex-1 bg-white p-6">
      <Link href="/courses/lesson" className="rounded-xl bg-slate-100 p-4 text-lg font-semibold text-slate-900">
        JavaScript Fundamentals
      </Link>
    </View>
  );
}
