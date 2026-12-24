import { Text, View } from "react-native";

export default function AnalysisScreen() {
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold text-slate-900">Analysis</Text>
      <Text className="mt-2 text-slate-600">You finished 4 lessons this week.</Text>
    </View>
  );
}
