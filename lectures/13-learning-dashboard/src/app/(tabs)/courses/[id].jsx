import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { courses } from "../../../data/courses";

export default function LessonScreen() {
  const { id } = useLocalSearchParams();
  const course = courses.find((item) => item.id === id);

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold text-slate-900">{course?.title ?? "Course not found"}</Text>
      <Text className="mt-3 text-lg text-slate-700">{course?.lesson}</Text>
    </View>
  );
}
