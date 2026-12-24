import { Image, Text, View } from "react-native";

export default function ProfileCard({ user }) {
  return (
    <View className="flex-row items-center gap-3 rounded-xl bg-white p-3">
      <Image
        source={{ uri: user.picture.medium }}
        className="h-14 w-14 rounded-full bg-slate-200"
      />
      <View className="flex-1">
        <Text className="text-base font-bold text-slate-900">
          {user.name.first} {user.name.last}
        </Text>
        <Text className="text-slate-500" numberOfLines={1}>
          {user.email}
        </Text>
      </View>
    </View>
  );
}
