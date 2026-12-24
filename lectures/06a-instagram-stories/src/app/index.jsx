import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import StoryCircle from "../components/StoryCircle";

const stories = [
  { id: "1", name: "Rahul", color: "bg-amber-700", seen: false },
  { id: "2", name: "Priya", color: "bg-purple-600", seen: true },
  { id: "3", name: "Aman", color: "bg-blue-600", seen: false },
  { id: "4", name: "Neha", color: "bg-pink-600", seen: false },
  { id: "5", name: "Rohit", color: "bg-green-600", seen: true },
  { id: "6", name: "anjali.sharma.official", color: "bg-orange-600", seen: false },
];

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <Text className="px-4 py-3 text-3xl font-bold text-white">Instagram</Text>

      <View className="border-b border-zinc-800 pb-3">
        <FlatList
          data={stories}
          horizontal
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <StoryCircle name={item.name} color={item.color} seen={item.seen} />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-3 px-4"
        />
      </View>

      <View className="flex-1 items-center justify-center">
        <Text className="text-lg text-zinc-500">Your Feed</Text>
      </View>
    </SafeAreaView>
  );
}
