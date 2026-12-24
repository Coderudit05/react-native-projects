import { Text, View } from "react-native";

export default function PrivacyScreen() {
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold text-slate-900">Privacy</Text>
      <Text className="mt-2 text-slate-600">Your data stays on this device.</Text>
    </View>
  );
}
