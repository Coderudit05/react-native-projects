import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { students } from "../../data/students";

const filters = ["All", "React Native", "JavaScript", "React"];

export default function StudentList() {
  const router = useRouter();
  const { course = "All" } = useLocalSearchParams();
  const visible = course === "All" ? students : students.filter((s) => s.course === course);

  return (
    <View className="flex-1 bg-white">
      <View className="flex-row flex-wrap gap-2 p-4">
        {filters.map((name) => (
          <Pressable
            key={name}
            onPress={() => router.setParams({ course: name })}
            className={`rounded-full px-4 py-2 ${course === name ? "bg-blue-600" : "bg-slate-200"}`}
          >
            <Text className={course === name ? "font-bold text-white" : "text-slate-700"}>{name}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerClassName="gap-3 px-4 pb-6"
        renderItem={({ item }) => (
          <Link href={`/students/${item.id}`} asChild>
            <Pressable className="rounded-xl bg-slate-100 p-4 active:bg-slate-200">
              <Text className="text-lg font-bold text-slate-900">{item.name}</Text>
              <Text className="text-slate-600">{item.course}</Text>
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={<Text className="text-slate-500">No students in {course}.</Text>}
      />
    </View>
  );
}
