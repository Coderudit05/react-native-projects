import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const lessons = {
  javaScript: {
    title: "JavaScript Course",
    description:
      "Is course mein hum variables, operators, conditions aur loops padhenge.",
  },
  "javaScript/variables": {
    title: "Variables & Data Types",
    description:
      'let name = "Sachin" mein name variable hai aur uski value ka type string hai.',
  },
  "javaScript/variables/memoryManage": {
    title: "Memory Management in JavaScript",
    description:
      "JavaScript values ke liye memory manage karta hai. Jab koi object reachable nahi rehta, garbage collector uski memory free kar sakta hai.",
  },
  "javaScript/operators": {
    title: "Operators in JavaScript",
    description:
      "5 + 3 mein + ek operator hai. Ye dono numbers ko add karta hai.",
  },
  "javaScript/conditions": {
    title: "Conditional Statements",
    description:
      "if (marks >= 40) se hum decide kar sakte hain ki pass wala message dikhana hai ya nahi.",
  },
  "javaScript/loops": {
    title: "Loops in JavaScript",
    description:
      "Agar 1 se 10 tak numbers print karne hain, toh hum loop use kar sakte hain.",
  },
  "javaScript/loops/forLoop": {
    title: "For Loop",
    description:
      "for (let i = 1; i <= 5; i++) mein counter 1 se shuru hota hai aur har round ke baad 1 badhta hai.",
  },
  "javaScript/loops/whileLoop": {
    title: "While Loop",
    description:
      "while pehle condition check karta hai. Condition true ho toh loop ki body chalti hai.",
  },
  "javaScript/loops/doWhileLoop": {
    title: "Do While Loop",
    description:
      "do...while pehle body chalata hai, phir condition check karta hai. Isliye body kam se kam ek baar chalti hai.",
  },
};

const CourseScreen = () => {
  const { slug } = useLocalSearchParams();
  const lessonKey = slug.join("/");
  const lesson = lessons[lessonKey];
  //   return (
  // <View className="">
  //   <Text className="">CourseScreen</Text>
  //   <Text className="">URL se mile segments</Text>
  //   {/* <Text className="">{slug}</Text> */}
  //   <Text className="">{JSON.stringify(slug)}</Text>
  // </View>

  // <View style={{ padding: 24, gap: 12 }}>
  //   <Text>{slug.join(" > ")}</Text>

  //   <Text style={{ fontSize: 24, fontWeight: "bold" }}>
  //     {lesson?.title ?? "Lesson nahi mila"}
  //   </Text>

  //   <Text style={{ fontSize: 17 }}>
  //     {lesson?.description ?? "Is topic ka content abhi add nahi hua hai."}
  //   </Text>
  // </View>
  //   );

  return (
    <View className="p-[24px] gap-[12px]">
      <Text>{slug.join(" > ")}</Text>

      <Text className="text-[24px] font-bold">
        {lesson?.title ?? "Lesson nahi mila"}
      </Text>

      <Text className="text-[17px]">
        {lesson?.description ?? "Is topic ka content abhi add nahi hua hai."}
      </Text>
    </View>
  );
};

export default CourseScreen;
