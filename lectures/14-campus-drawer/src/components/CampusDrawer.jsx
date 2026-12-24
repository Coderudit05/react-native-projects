import { DrawerContentScrollView, DrawerItemList } from "expo-router/drawer";
import { Text, View } from "react-native";

export default function CampusDrawer(props) {
  return (
    <DrawerContentScrollView {...props}>
      <View className="mb-3 gap-1 rounded-2xl bg-blue-700 p-4">
        <View className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <Text className="text-xl font-bold text-blue-700">A</Text>
        </View>
        <Text className="text-lg font-bold text-white">Asha Sharma</Text>
        <Text className="text-blue-100">React Native batch</Text>
      </View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}
