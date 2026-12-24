import { Text, View } from "react-native";

export default function LessonScreen() {
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold text-slate-900">What is a variable?</Text>
      <Text className="mt-2 text-lg text-slate-700">A variable gives a value a name.</Text>
    </View>
  );
}
