import { useState } from "react";
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FormInput from "../components/FormInput";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hidden, setHidden] = useState(true);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const canSubmit = email.length > 0 && password.length > 0;

  const handleLogin = () => {
    const nextErrors = {};
    if (!email.includes("@")) nextErrors.email = "Enter a valid email address";
    if (password.length < 6) nextErrors.password = "Use at least 6 characters";

    setErrors(nextErrors);
    const isValid = Object.keys(nextErrors).length === 0;
    setMessage(isValid ? `Welcome, ${email.trim()}` : "");
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView className="flex-1" behavior="padding">
        <ScrollView
          contentContainerClassName="flex-grow justify-center gap-5 p-6"
          keyboardShouldPersistTaps="handled"
        >
          <View className="gap-1">
            <Text className="text-3xl font-extrabold text-slate-900">Welcome back</Text>
            <Text className="text-base text-slate-500">Log in to continue learning</Text>
          </View>

          <FormInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            placeholder="asha@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <View className="gap-2">
            <FormInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              placeholder="At least 6 characters"
              secureTextEntry={hidden}
              autoCapitalize="none"
              onSubmitEditing={handleLogin}
            />
            <Pressable onPress={() => setHidden(!hidden)} hitSlop={10} className="self-end">
              <Text className="font-semibold text-blue-600">
                {hidden ? "Show password" : "Hide password"}
              </Text>
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="button"
            disabled={!canSubmit}
            onPress={handleLogin}
            className="items-center rounded-xl bg-blue-600 py-4 active:bg-blue-800 disabled:opacity-40"
          >
            <Text className="text-base font-bold text-white">Log in</Text>
          </Pressable>

          {message ? (
            <Text className="rounded-xl bg-green-100 p-4 text-center text-green-800">
              {message}
            </Text>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
