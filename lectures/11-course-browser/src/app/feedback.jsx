import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import ActionButton from "../components/ActionButton";

export default function FeedbackScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <Text className="text-lg text-slate-700">This screen slides up over the current one.</Text>
      <ActionButton title="Close" onPress={() => router.back()} />
    </View>
  );
}
