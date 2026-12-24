import { Link } from "expo-router";
import { View } from "react-native";
import { courses } from "../../data/courses";

export default function CourseList() {
  return (
    <View className="flex-1 gap-3 bg-slate-100 p-4">
      {courses.map((course) => (
        <Link
          key={course.id}
          href={`/courses/${course.id}`}
          className="rounded-xl bg-white p-4 text-lg font-semibold text-slate-900"
        >
          {course.title}
        </Link>
      ))}
    </View>
  );
}
