import { View } from "react-native";
import MenuCard from "../../components/MenuCard";

export default function OthersScreen() {
  return (
    <View className="flex-1 gap-3 bg-slate-100 p-4">
      <MenuCard href="/others/privacy" title="Privacy" subtitle="What we store" />
      <MenuCard href="/others/analysis" title="Analysis" subtitle="Your weekly activity" />
    </View>
  );
}
