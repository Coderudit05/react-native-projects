import { Link } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { courses } from "../data/courses";

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-slate-100" contentContainerClassName="gap-4 p-4">
      {courses.map((course) => (
        <View key={course.id} className="gap-2 rounded-2xl bg-white p-4">
          <Text className="text-xl font-bold text-slate-900">{course.title}</Text>
          {course.lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={{
                pathname: "/courses/[courseId]/lessons/[lessonId]",
                params: { courseId: course.id, lessonId: lesson.id },
              }}
              className="py-1 text-base text-blue-600"
            >
              {lesson.title}
            </Link>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}
