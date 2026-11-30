import { Link, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { posts } from "../../data/posts";

export default function PostDetails() {
  const { id } = useLocalSearchParams();
  const post = posts.find((item) => item.id === id);

  return (
    <View className="flex-1 gap-3 bg-white p-5">
      <Text className="text-2xl font-bold">{post ? post.title : "Post unavailable"}</Text>
      <Text>Post ID: {id}</Text>
      <Text className="text-lg">{post ? post.body : "This post could not be found."}</Text>
      <Link href="/feed" className="text-indigo-700">View all posts</Link>
    </View>
  );
}
