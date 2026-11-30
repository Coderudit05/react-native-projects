import { Link } from "expo-router";
import { FlatList, Pressable, Text } from "react-native";
import { posts } from "../../data/posts";

export default function PostList() {
  return (
    <FlatList
      className="flex-1 bg-white p-4"
      ListHeaderComponent={<Text className="mb-4 text-2xl font-bold">Campus posts</Text>}
      data={posts}
      keyExtractor={(post) => post.id}
      renderItem={({ item }) => (
        <Link href={{ pathname: "/posts/[id]", params: { id: item.id } }} asChild>
          <Pressable accessibilityRole="link" className="mb-3 rounded-lg bg-indigo-50 p-4">
            <Text className="text-lg text-indigo-900">{item.title}</Text>
          </Pressable>
        </Link>
      )}
    />
  );
}
