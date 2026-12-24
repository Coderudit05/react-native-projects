import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

const PAGE_SIZE = 10;

export default function EndlessPosts() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPage() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${PAGE_SIZE}`,
        );
        if (!response.ok) throw new Error("Request failed");
        const newPosts = await response.json();

        if (!active) return;
        setPosts((previous) => (page === 1 ? newPosts : [...previous, ...newPosts]));
        setHasMore(newPosts.length === PAGE_SIZE);
      } catch {
        if (active) setError("Could not load more posts.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPage();
    return () => {
      active = false;
    };
  }, [page]);

  const loadMore = () => {
    if (loading || !hasMore || error) return;
    setLoading(true);
    setPage(page + 1);
  };

  return (
    <FlatList
      className="flex-1 bg-slate-100"
      contentContainerClassName="gap-3 p-4"
      data={posts}
      keyExtractor={(post) => String(post.id)}
      renderItem={({ item }) => (
        <View className="gap-1 rounded-xl bg-white p-4">
          <Text className="font-bold text-blue-600">Post {item.id}</Text>
          <Text className="text-base font-bold capitalize text-slate-900">{item.title}</Text>
          <Text className="text-slate-600" numberOfLines={2}>
            {item.body}
          </Text>
        </View>
      )}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        <View className="items-center py-4">
          {loading ? <ActivityIndicator color="#2563eb" /> : null}
          {error ? <Text className="text-red-600">{error}</Text> : null}
          {!hasMore ? <Text className="text-slate-500">You have seen every post</Text> : null}
        </View>
      }
    />
  );
}
