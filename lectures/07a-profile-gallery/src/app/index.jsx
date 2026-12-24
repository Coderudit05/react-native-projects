import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import ProfileCard from "../components/ProfileCard";

const API = "https://randomuser.me/api/?results=12";

async function fetchUsers() {
  const response = await fetch(API);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  const data = await response.json();
  return data.results;
}

export default function ProfileGallery() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      setUsers(await fetchUsers());
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const retry = () => {
    setStatus("loading");
    load();
  };

  const refresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  if (status === "loading") {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-slate-100">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="text-slate-600">Loading profiles...</Text>
      </View>
    );
  }

  if (status === "error") {
    return (
      <View className="flex-1 items-center justify-center gap-4 bg-slate-100 p-6">
        <Text className="text-center text-lg text-slate-700">
          Could not load profiles. Check your internet connection.
        </Text>
        <Pressable onPress={retry} className="rounded-xl bg-blue-600 px-6 py-3 active:opacity-80">
          <Text className="font-bold text-white">Try again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      className="flex-1 bg-slate-100"
      contentContainerClassName="gap-3 p-4"
      data={users}
      keyExtractor={(user) => user.login.uuid}
      renderItem={({ item }) => <ProfileCard user={item} />}
      ListEmptyComponent={<Text className="text-center text-slate-500">No profiles yet.</Text>}
      refreshing={refreshing}
      onRefresh={refresh}
    />
  );
}
