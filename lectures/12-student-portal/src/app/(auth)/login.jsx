import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useSession } from "../../context/SessionContext";

export default function LoginScreen() {
  const { signIn } = useSession();
  const [name, setName] = useState("");
  const isEmpty = name.trim() === "";

  return (
    <View className="flex-1 justify-center gap-4 bg-white p-6">
      <Text className="text-3xl font-extrabold text-slate-900">Student Portal</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        placeholderTextColor="#94a3b8"
        className="rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900"
      />
      <Pressable
        disabled={isEmpty}
        onPress={() => signIn(name.trim())}
        className="items-center rounded-xl bg-emerald-600 py-4 active:bg-emerald-800 disabled:opacity-40"
      >
        <Text className="font-bold text-white">Log in</Text>
      </Pressable>
      <Link href="/signup" className="text-center font-semibold text-emerald-700">
        Create account
      </Link>
      <Link href="/forgot-password" className="text-center text-slate-500">
        Forgot password?
      </Link>
    </View>
  );
}
