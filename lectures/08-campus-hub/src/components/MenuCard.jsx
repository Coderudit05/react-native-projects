import { Link } from "expo-router";
import { Pressable, Text } from "react-native";

export default function MenuCard({ href, title, subtitle }) {
  return (
    <Link href={href} asChild>
      <Pressable className="rounded-2xl bg-white p-4 active:bg-blue-50">
        <Text className="text-lg font-bold text-slate-900">{title}</Text>
        <Text className="text-slate-500">{subtitle}</Text>
      </Pressable>
    </Link>
  );
}
