import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import ActionButton from "../../components/ActionButton";
import { courses } from "../../data/courses";

export default function CourseDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const course = courses.find((item) => item.id === id);

  if (!course) return <Text className="p-6">Course not found.</Text>;

  const nextHref = `/courses/${course.next}`;

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <Stack.Screen options={{ title: course.title }} />
      <Text className="text-2xl font-bold text-slate-900">{course.title}</Text>
      <ActionButton title="push next course" onPress={() => router.push(nextHref)} />
      <ActionButton title="replace with next course" onPress={() => router.replace(nextHref)} />
      <ActionButton title="back" onPress={() => router.back()} />
      <ActionButton title="dismissTo course list" onPress={() => router.dismissTo("/courses")} />
    </View>
  );
}
