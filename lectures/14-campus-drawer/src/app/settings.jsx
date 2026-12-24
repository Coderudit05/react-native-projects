import { useState } from "react";
import { Switch, Text, View } from "react-native";

export default function SettingsScreen() {
  const [notify, setNotify] = useState(true);

  return (
    <View className="flex-1 bg-white p-6">
      <View className="flex-row items-center justify-between">
        <Text className="text-lg text-slate-900">Class reminders</Text>
        <Switch value={notify} onValueChange={setNotify} />
      </View>
    </View>
  );
}
