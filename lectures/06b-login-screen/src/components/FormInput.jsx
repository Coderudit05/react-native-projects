import { Text, TextInput, View } from "react-native";

export default function FormInput({ label, error, ...inputProps }) {
  return (
    <View className="gap-1.5">
      <Text className="font-semibold text-slate-700">{label}</Text>
      <TextInput
        className={`rounded-xl border bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 ${
          error ? "border-red-500" : "border-slate-300"
        }`}
        placeholderTextColor="#94a3b8"
        {...inputProps}
      />
      {error ? <Text className="text-sm text-red-600">{error}</Text> : null}
    </View>
  );
}
