import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

const screens = { feed: "/feed", profile: "/me", privacy: "/others/privacy" };

export default function SearchScreen() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleGo = () => {
    const href = screens[text.trim().toLowerCase()];
    if (!href) {
      setError(`No screen called "${text}"`);
      return;
    }
    setError("");
    router.push(href);
  };

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <TextInput
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleGo}
        placeholder="Try: feed, profile, privacy"
        placeholderTextColor="#94a3b8"
        autoCapitalize="none"
        className="rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900"
      />
      {error ? <Text className="text-red-600">{error}</Text> : null}
      <Pressable onPress={handleGo} className="items-center rounded-xl bg-blue-600 py-3 active:bg-blue-800">
        <Text className="font-bold text-white">Go</Text>
      </Pressable>
    </View>
  );
}
