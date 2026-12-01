import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { students } from "../../data/students";

const StudentProfile = () => {
  const { id } = useLocalSearchParams();

  const student = students.find((item) => item.id === id);

  if (!student) {
    return <Text className="p-5">Student nahi mila.</Text>;
  }

  return (
    <View className="flex-1 bg-white p-5">
      <Text className="text-2xl font-bold">{student.name}</Text>
      <Text className="mt-2">Student ID: {student.id}</Text>
      <Text>Course: {student.course}</Text>
    </View>
  );
};

export default StudentProfile;
