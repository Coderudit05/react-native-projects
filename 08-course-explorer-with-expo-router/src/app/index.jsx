import { Link } from "expo-router";
import { Text, View } from "react-native";

const Home = () => {
  return (
    <View className="gap-4 p-6">
      <Text className="bg-indigo-500 w-fit px-2 py-4 rounded-lg text-2xl text-white">
        Course Explorer
      </Text>
      <Link href="/courses/javaScript/abc"> Page Not Found Test here</Link>
      <Link href="/courses/javaScript"> 1. JavaScript Course</Link>
      <Link href="/courses/javaScript/variables">
        {" "}
        2. Variables & Data Types
      </Link>
      <Link href="/courses/javaScript/variables/memoryManage">
        {" "}
        3. Memory Mangement in Js
      </Link>
      <Link href="/courses/javaScript/operators">
        {" "}
        4. Operators in JavaScript
      </Link>
      <Link href="/courses/javaScript/conditions">
        {" "}
        5. Conditional Statements in JavaScript
      </Link>
      <Link href="/courses/javaScript/loops"> 6. Loops in JavaScript</Link>
      <Link href="/courses/javaScript/loops/forLoop">
        {" "}
        6.1 for Loops in JavaScript
      </Link>
      <Link href="/courses/javaScript/loops/whileLoop">
        {" "}
        6.2 while Loops in JavaScript
      </Link>
      <Link href="/courses/javaScript/loops/doWhileLoop">
        {" "}
        6.3 do while Loops in JavaScript
      </Link>
    </View>
  );
};

export default Home;
