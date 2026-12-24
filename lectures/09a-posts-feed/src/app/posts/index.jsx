import { Link } from "expo-router";
import { FlatList, Pressable, Text } from "react-native";
import { posts } from "../../data/posts";

export default function PostList() {
  return (
    <FlatList
      className="flex-1 bg-white"
      contentContainerClassName="gap-3 p-4"
      data={posts}
      keyExtractor={(post) => post.id}
      renderItem={({ item }) => (
        <Link href={{ pathname: "/posts/[id]", params: { id: item.id } }} asChild>
          <Pressable className="rounded-xl bg-indigo-50 p-4 active:bg-indigo-100">
            <Text className="text-lg font-semibold text-indigo-900">{item.title}</Text>
          </Pressable>
        </Link>
      )}
    />
  );
}
