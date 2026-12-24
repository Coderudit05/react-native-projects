import { ScrollView, Text } from "react-native";
import MenuCard from "../components/MenuCard";

const menu = [
  { href: "/feed", title: "Feed", subtitle: "Latest posts from your batch" },
  { href: "/search", title: "Search", subtitle: "Jump to any screen by name" },
  { href: "/me", title: "My profile", subtitle: "Your details and log out" },
  { href: "/others", title: "Others", subtitle: "Privacy and analysis" },
];

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-slate-100" contentContainerClassName="gap-3 p-4">
      <Text className="text-3xl font-extrabold text-slate-900">Campus Hub</Text>
      {menu.map((item) => (
        <MenuCard key={item.href} {...item} />
      ))}
    </ScrollView>
  );
}
