import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 gap-3 bg-slate-50 p-6">
      <Text className="text-2xl font-bold text-slate-900">Learning Dashboard</Text>
      <Text className="text-slate-600">Open Courses to continue your lesson.</Text>
      <Link href="/help" className="font-semibold text-blue-700">
        Need help?
      </Link>
    </View>
  );
}
