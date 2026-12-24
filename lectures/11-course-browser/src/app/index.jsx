import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import ActionButton from "../components/ActionButton";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 justify-center gap-3 bg-white p-6">
      <Text className="text-3xl font-extrabold text-slate-900">Course Browser</Text>
      <ActionButton title="Browse courses" onPress={() => router.push("/courses")} />
      <ActionButton title="Give feedback" onPress={() => router.push("/feedback")} />
    </View>
  );
}
