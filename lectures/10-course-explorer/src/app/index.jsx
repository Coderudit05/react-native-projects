import { Link } from "expo-router";
import { View } from "react-native";

const linkStyle = "rounded-xl bg-white p-4 text-base font-semibold text-indigo-700";

export default function HomeScreen() {
  return (
    <View className="flex-1 gap-3 bg-slate-100 p-4">
      <Link href="/courses/javascript" className={linkStyle}>
        JavaScript course
      </Link>
      <Link href="/courses/javascript/loops/for-loop" className={linkStyle}>
        Jump straight to: for loop
      </Link>
      <Link href="/courses/javascript/abc" className={linkStyle}>
        Test 1: route matches, lesson is missing
      </Link>
      <Link href="/abc" className={linkStyle}>
        Test 2: no route matches
      </Link>
    </View>
  );
}
