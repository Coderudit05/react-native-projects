import { Link, Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { posts } from "../../data/posts";

export default function PostDetails() {
  const { id } = useLocalSearchParams();
  const post = posts.find((item) => item.id === id);

  if (!post) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-white p-6">
        <Stack.Screen options={{ title: "Not found" }} />
        <Text className="text-lg text-slate-700">No post with ID {id}</Text>
        <Link href="/posts" className="font-bold text-indigo-600">
          See all posts
        </Link>
      </View>
    );
  }

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <Stack.Screen options={{ title: post.title }} />
      <Text className="text-2xl font-bold text-slate-900">{post.title}</Text>
      <Text className="text-lg text-slate-700">{post.body}</Text>
    </View>
  );
}
