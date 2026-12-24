import { useState } from "react";
import { Platform, Text, View } from "react-native";
import CourseAction from "../components/CourseAction";

const tip = Platform.select({
  android: "Tip: swipe from the left edge to go back.",
  ios: "Tip: swipe right to go back.",
  default: "Tip: use your browser's Back button.",
});

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  return (
    <View className="flex-1 gap-4 p-6 web:mx-auto web:w-full web:max-w-2xl web:bg-blue-50 ios:bg-slate-50 android:bg-green-50">
      <Text className="text-2xl font-bold text-slate-900">JavaScript Fundamentals</Text>
      <Text className="text-slate-600">Running on: {Platform.OS}</Text>
      <Text className="text-slate-600">{tip}</Text>
      <Text className="text-slate-600">Lessons opened: {count}</Text>
      <CourseAction onPress={() => setCount(count + 1)} />
    </View>
  );
}
