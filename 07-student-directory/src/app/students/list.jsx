import { Link } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { students } from "../../data/students";

const List = () => {
  return (
    <View className="flex-1 bg-white p-5">
      <Text className="mb-4 text-2xl font-bold">Student Directory</Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        // renderItem={({ item }) => (
        //   <View className="mb-3 rounded-lg bg-slate-100 p-4">
        //     <Text className="text-lg font-bold">{item.name}</Text>
        //     <Text className="text-slate-600">{item.course}</Text>
        //   </View>
        // )}

        renderItem={({ item }) => (
          <Link href={`students/${item.id}`} asChild>
            <Pressable className="mb-5 rounded-lg bg-slate-100 p-4">
              <Text className="text-lg font-bold">{item.name}</Text>
              <Text>{item.course}</Text>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
};

export default List;
