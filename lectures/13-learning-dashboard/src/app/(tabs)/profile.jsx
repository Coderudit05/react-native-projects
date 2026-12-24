import { Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-slate-50 p-6">
      <Text className="text-2xl font-bold text-slate-900">Asha Sharma</Text>
      <Text className="mt-1 text-slate-600">3 courses in progress</Text>
    </View>
  );
}
