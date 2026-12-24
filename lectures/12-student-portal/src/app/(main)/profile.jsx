import { Pressable, Text, View } from "react-native";
import { useSession } from "../../context/SessionContext";

export default function ProfileScreen() {
  const { user, signOut } = useSession();

  return (
    <View className="flex-1 gap-4 bg-white p-6">
      <Text className="text-2xl font-bold text-slate-900">{user?.name}</Text>
      <Pressable onPress={signOut} className="items-center rounded-xl bg-red-600 py-3 active:bg-red-800">
        <Text className="font-bold text-white">Log out</Text>
      </Pressable>
    </View>
  );
}
