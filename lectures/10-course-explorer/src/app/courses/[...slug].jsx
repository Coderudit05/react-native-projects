import { Link, Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { lessons } from "../../data/lessons";

export default function CourseScreen() {
  const { slug } = useLocalSearchParams();
  const key = slug.join("/");
  const lesson = lessons[key];

  // Lessons exactly one level below this one
  const children = Object.keys(lessons).filter(
    (path) => path.startsWith(`${key}/`) && path.split("/").length === slug.length + 1,
  );

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="gap-4 p-6">
      <Stack.Screen options={{ title: lesson?.title ?? "Lesson not found" }} />

      <View className="flex-row flex-wrap items-center gap-2">
        {slug.map((part, index) => (
          <Link
            key={part}
            dismissTo
            href={`/courses/${slug.slice(0, index + 1).join("/")}`}
            className="rounded-full bg-indigo-100 px-3 py-1 text-indigo-800"
          >
            {part}
          </Link>
        ))}
      </View>

      <Text className="text-2xl font-bold text-slate-900">{lesson?.title ?? "Lesson not found"}</Text>
      <Text className="text-lg text-slate-700">
        {lesson?.text ?? `We have no lesson saved for "${key}".`}
      </Text>

      {children.map((path) => (
        <Link
          key={path}
          href={`/courses/${path}`}
          className="rounded-xl border border-slate-200 p-4 text-base font-semibold text-indigo-700"
        >
          {lessons[path].title}
        </Link>
      ))}
    </ScrollView>
  );
}
