import { Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { students } from "../../data/students";

export default function StudentProfile() {
  const { id } = useLocalSearchParams();
  const student = students.find((item) => item.id === id);

  return (
    <View className="flex-1 items-center gap-2 bg-white p-6">
      <Stack.Screen options={{ title: student?.name ?? "Student not found" }} />
      {student ? (
        <>
          <View className="h-24 w-24 items-center justify-center rounded-full bg-blue-600">
            <Text className="text-4xl font-bold text-white">{student.name[0]}</Text>
          </View>
          <Text className="text-2xl font-bold text-slate-900">{student.name}</Text>
          <Text className="text-slate-600">Roll no. {student.id}</Text>
          <Text className="text-slate-600">
            {student.course} · {student.city}
          </Text>
        </>
      ) : (
        <Text className="text-slate-600">No student has ID {id}.</Text>
      )}
    </View>
  );
}
