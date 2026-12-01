import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import "../../global.css";

const Index = () => {
  return (
    <View className="flex-1 items-center justify-center bg-black">
      {/* <Text className="text-white">Hello how are you brother</Text> */}
      <Link href="/students/list" asChild>
        <Pressable className="rounded-lg bg-blue-600 px-6 py-3">
          <Text className="text-white text-2xl">View All Students</Text>
        </Pressable>
      </Link>
    </View>
  );
};

export default Index;
