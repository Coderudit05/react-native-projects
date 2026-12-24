import { Text, View } from "react-native";

export default function StoryCircle({ name, color, seen = false }) {
  return (
    <View className="w-20 items-center gap-1.5">
      <View
        className={`h-20 w-20 items-center justify-center rounded-full border-2 ${
          seen ? "border-zinc-600" : "border-pink-500"
        }`}
      >
        <View
          className={`h-[68px] w-[68px] items-center justify-center rounded-full ${color}`}
        >
          <Text className="text-2xl font-bold text-white">{name[0]}</Text>
        </View>
      </View>
      <Text className="text-xs text-white" numberOfLines={1}>
        {name}
      </Text>
    </View>
  );
}
