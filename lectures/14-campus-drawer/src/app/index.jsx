import { useNavigation } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function DashboardScreen() {
  const navigation = useNavigation();

  return (
    <View className="flex-1 gap-4 bg-white p-6">
      <Text className="text-2xl font-bold text-slate-900">Welcome, Asha</Text>
      <Pressable
        onPress={() => navigation.openDrawer()}
        className="items-center rounded-xl bg-blue-700 py-3 active:bg-blue-900"
      >
        <Text className="font-bold text-white">Open menu</Text>
      </Pressable>
    </View>
  );
}
