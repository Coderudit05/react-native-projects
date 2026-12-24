import { Link } from "expo-router";
import { FlatList, Pressable, Text } from "react-native";
import { courses } from "../../../data/courses";

export default function CoursesScreen() {
  return (
    <FlatList
      className="flex-1 bg-slate-50"
      contentContainerClassName="gap-3 p-4"
      data={courses}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Link href={`/courses/${item.id}`} asChild>
          <Pressable className="rounded-xl border border-slate-200 bg-white p-4 active:bg-blue-50">
            <Text className="text-lg font-semibold text-slate-900">{item.title}</Text>
            <Text className="mt-1 text-blue-700">Open lesson</Text>
          </Pressable>
        </Link>
      )}
    />
  );
}
