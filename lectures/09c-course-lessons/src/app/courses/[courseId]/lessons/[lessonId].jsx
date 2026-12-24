import { Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { courses } from "../../../../data/courses";

export default function LessonScreen() {
  const { courseId, lessonId } = useLocalSearchParams();
  const course = courses.find((item) => item.id === courseId);
  const lesson = course?.lessons.find((item) => item.id === lessonId);

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <Stack.Screen options={{ title: course?.title ?? "Unknown course" }} />
      <Text className="text-2xl font-bold text-slate-900">{lesson?.title ?? "Lesson not found"}</Text>
      <Text className="text-lg text-slate-700">{lesson?.text ?? `${courseId} / ${lessonId}`}</Text>
    </View>
  );
}
