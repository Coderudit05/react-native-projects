import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function ProfileScreen() {
  const router = useRouter();

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white p-6">
      <Text className="text-3xl font-bold text-blue-600">Asha Verma</Text>
      <Text className="text-slate-600">React Native batch</Text>
      <Pressable onPress={goBack} className="rounded-xl border border-blue-600 px-6 py-3 active:bg-blue-50">
        <Text className="font-bold text-blue-600">Go back</Text>
      </Pressable>
    </View>
  );
}
