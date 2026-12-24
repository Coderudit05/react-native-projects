import { Link } from "expo-router";
import { Text, View } from "react-native";
import { useSession } from "../../context/SessionContext";

export default function PortalHome() {
  const { user } = useSession();

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <Text className="text-2xl font-bold text-slate-900">Hello, {user?.name}</Text>
      <Link href="/profile" className="font-semibold text-emerald-700">
        Open my profile
      </Link>
    </View>
  );
}
