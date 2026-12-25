# Lecture 6: Styling with NativeWind (Tailwind CSS)

By the end of this lecture you can style any screen with Tailwind classes, change styles when a button is pressed or an input has an error, and build a login screen without writing a `StyleSheet`.

**Before you start:** you should know View, Text, Pressable, Flexbox, props and `useState` (lectures 3 to 5).

| Part | What you do |
| --- | --- |
| [1. What is NativeWind?](#1-what-is-nativewind) | Understand the idea |
| [2. Install it](#2-install-it) | Set up a project and check it works |
| [3. First build: event ticket](#3-first-build-event-ticket) | Use your first classes |
| [4. StyleSheet to Tailwind](#4-stylesheet-to-tailwind) | Translate styles you already know |
| [5. Styles that change](#5-styles-that-change) | Pressed, disabled, focused and conditional styles |
| [6. Lists and scroll containers](#6-lists-and-scroll-containers) | Style the content inside a FlatList |
| [7. When you still need a style object](#7-when-you-still-need-a-style-object) | Know the exceptions |
| [8. Project A: Instagram stories](#8-project-a-instagram-stories) | Rebuild the lecture 5 project |
| [9. Project B: login screen](#9-project-b-login-screen) | Build a form with validation |
| [10. Checkpoint](#10-checkpoint) | Test yourself |

---

## 1. What is NativeWind?

**Tailwind CSS** is a set of short class names. Each one does a single styling job: `p-4` adds padding, `flex-row` puts children side by side.

**NativeWind** lets React Native components use those classes. It gives them a `className` prop and turns the classes into normal React Native styles.

```mermaid
flowchart LR
  A["className='p-4 bg-white'"] --> B[NativeWind]
  B --> C["padding: 16<br/>backgroundColor: white"]
  C --> D[Native Android or iOS view]
```

The same label, written both ways:

```jsx
// StyleSheet
<Text style={styles.label}>Campus event</Text>

const styles = StyleSheet.create({
  label: { fontSize: 18, fontWeight: "700", color: "#1d4ed8" },
});
```

```jsx
// NativeWind
<Text className="text-lg font-bold text-blue-700">Campus event</Text>
```

> [!TIP]
> Every class is a shortcut for a style you already know. If you can't explain what `items-center` does, revise Flexbox in lecture 4 first. NativeWind saves typing. It doesn't replace understanding.

> [!IMPORTANT]
> **Course rule from here on: Tailwind first.** Every project from this lecture to the last one uses `className`. Section 7 lists the few places where a style object is still needed.

---

## 2. Install it

**In a hurry?** The [06a-instagram-stories](../06a-instagram-stories) folder is already set up. Run `npm ci`, then `npx expo start`.

To add NativeWind to your own Expo project, follow these five steps. Run every command in the folder that contains `package.json`, and stop Expo first with <kbd>Ctrl</kbd> + <kbd>C</kbd>.

### Step 1: Install the packages

```powershell
npm install nativewind@4
npm install --save-dev tailwindcss@^3.4.17
npx expo install babel-preset-expo react-native-reanimated react-native-worklets react-native-safe-area-context
npx tailwindcss init
```

| Package | Why we need it |
| --- | --- |
| `nativewind` | Adds `className` to React Native components |
| `tailwindcss` | Creates the styles. NativeWind 4 needs Tailwind **version 3**, not 4 |
| `react-native-reanimated`, `react-native-worklets` | NativeWind uses them for animations |
| `babel-preset-expo` | Lets us tell Expo to use NativeWind when it reads JSX |

The last command creates `tailwind.config.js`.

### Step 2: Tell Tailwind where your screens are

`tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: { extend: {} },
  plugins: [],
};
```

`content` is the list of files Tailwind reads to find class names. A file outside this list gets no styles.

Create `global.css` next to `package.json`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 3: Set up Babel and Metro

`babel.config.js`

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
```

`metro.config.js`

```js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: "./global.css", inlineRem: 16 });
```

> [!WARNING]
> Don't leave out `inlineRem: 16`. Without it, `p-4` is 14 on a phone but 16 on the web, so your sizes won't match the table in section 4.

### Step 4: Load the CSS

At the top of `src/app/_layout.jsx`:

```jsx
import "../../global.css";
```

It belongs in the root layout because that file loads before every screen.

### Step 5: Check that it works

Put this in `src/app/index.jsx`:

```jsx
import { Text, View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold text-blue-700">NativeWind works</Text>
    </View>
  );
}
```

Start Expo with a clean cache, because the config files changed:

```powershell
npx expo start --clear
```

You should see large, bold, blue text:

<img src="images/01-setup-check.png" width="340" alt="Screen with the words NativeWind works in large, bold, blue text">

<details>
<summary><b>The text is plain and black. What do I check?</b></summary>

1. Is `global.css` imported in the root `_layout.jsx`?
2. Does `content` in `tailwind.config.js` match your folder? If your screens are in `app/` and not `src/app/`, change the path.
3. Did you restart with `--clear`?
4. Are `babel.config.js` and `metro.config.js` next to `package.json`?

</details>

---

## 3. First build: event ticket

Replace the test screen with this ticket.

<img src="images/02-event-ticket.png" width="340" alt="White ticket card with a blue date tile on the left and the event name and place on the right">

```jsx
import { Text, View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-100 px-5">
      <View className="w-full max-w-sm flex-row items-center gap-4 rounded-xl border border-slate-300 bg-white p-4">
        <View className="items-center rounded-lg bg-blue-100 px-3 py-2">
          <Text className="text-xs font-bold text-blue-800">DEC</Text>
          <Text className="text-2xl font-bold text-blue-950">12</Text>
        </View>
        <View className="flex-1 gap-1">
          <Text className="text-lg font-bold text-slate-900">Campus Tech Meetup</Text>
          <Text className="text-sm text-slate-600">10 AM · Computer Lab 2</Text>
        </View>
      </View>
    </View>
  );
}
```

| Class | What it does here |
| --- | --- |
| `flex-row` | Puts the date tile and the details side by side |
| `items-center` | Lines them up in the middle, top to bottom |
| `gap-4` | Leaves a space of 16 between the two groups |
| `flex-1` on the details | Takes the remaining width, so a long title wraps instead of overflowing |
| `w-full max-w-sm` | Fills a small screen, but stops growing on a wide one |
| `rounded-xl border border-slate-300` | Rounded corners with a thin grey border |

**Try it:** change `flex-row` to `flex-col`. Predict where the date goes before you save.

---

## 4. StyleSheet to Tailwind

| StyleSheet | Tailwind class |
| --- | --- |
| `flex: 1` | `flex-1` |
| `flexDirection: "row"` | `flex-row` |
| `justifyContent: "space-between"` | `justify-between` |
| `alignItems: "center"` | `items-center` |
| `alignSelf: "flex-end"` | `self-end` |
| `flexWrap: "wrap"` | `flex-wrap` |
| `gap: 12` | `gap-3` |
| `padding: 16` | `p-4` |
| `paddingHorizontal: 16` | `px-4` |
| `marginTop: 12` | `mt-3` |
| `width: 64, height: 64` | `w-16 h-16` |
| `borderRadius: 12` | `rounded-xl` |
| A full circle | `rounded-full` |
| `borderWidth: 1` with a colour | `border border-slate-300` |
| `backgroundColor: "white"` | `bg-white` |
| `fontSize: 18, fontWeight: "700"` | `text-lg font-bold` |
| `color: "#64748b"` | `text-slate-500` |
| `position: "absolute", top: 12, right: 12` | `absolute top-3 right-3` |

**How the numbers work:** multiply by 4. So `p-4` is 16, `gap-3` is 12 and `w-16` is 64.

**How the colours work:** a name and a shade. `blue-100` is very light and `blue-900` is very dark.

**Need a size that isn't on the scale?** Use square brackets: `w-[68px]` or `bg-[#4338ca]`. Do this rarely.

> [!WARNING]
> Grid classes such as `grid` and `grid-cols-3` only work on the web. On phones use `flex-row flex-wrap`, or FlatList with `numColumns`.

---

## 5. Styles that change

### Pressed, disabled and focused

In lecture 3, a pressed button needed a function inside `style`. Tailwind only needs a prefix:

```jsx
<Pressable
  disabled={!canSubmit}
  onPress={handleLogin}
  className="items-center rounded-xl bg-blue-600 py-4 active:bg-blue-800 disabled:opacity-40"
>
```

One button, three states, no extra code:

<img src="images/04-button-states.png" width="640" alt="The same Log in button three times: pale when disabled, blue when normal, dark blue when pressed">

| Prefix | Works when | Use it on |
| --- | --- | --- |
| `active:` | A finger is on it | `Pressable` |
| `disabled:` | The `disabled` prop is true | `Pressable` |
| `focus:` | The user is typing in it | `TextInput` |
| `dark:` | The phone is in dark mode | Any component |
| `android:` `ios:` `web:` | The app runs on that platform | Any component (lecture 15) |

### Styles that depend on data

Use a template string with a ternary:

```jsx
<View
  className={`rounded-full border-2 ${seen ? "border-zinc-600" : "border-pink-500"}`}
/>
```

### The mistake everyone makes

Never build a class name from pieces.

```jsx
// Wrong: Tailwind never sees "bg-teal-600"
function WrongBox({ color }) {
  return <View className={`h-20 w-full rounded-xl bg-${color}-600`} />;
}
<WrongBox color="teal" />

// Right: the whole class name is written in the file
function RightBox({ color }) {
  return <View className={`h-20 w-full rounded-xl ${color}`} />;
}
<RightBox color="bg-orange-600" />
```

This is what those two boxes look like on screen. Both have a thin border added so you can see the empty one:

<img src="images/03-dynamic-class.png" width="340" alt="The first box is empty because its class was built from pieces. The second box is orange.">

**Why?** Tailwind reads your files as plain text and only creates the classes it finds written out in full. The text `bg-${color}-600` is not a class name, so no style is made. There is no error message either, which makes this bug hard to find.

---

## 6. Lists and scroll containers

ScrollView and FlatList have two boxes: the **window** you look through, and the **content** that moves inside it. Each has its own prop.

| Instead of | Write | It styles |
| --- | --- | --- |
| `style` | `className` | The window |
| `contentContainerStyle` | `contentContainerClassName` | The content inside |
| `columnWrapperStyle` | `columnWrapperClassName` | Each row, when `numColumns` is used |

```jsx
<FlatList
  className="flex-1 bg-slate-100"
  contentContainerClassName="gap-3 p-4"
  data={courses}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <CourseCard course={item} />}
/>
```

---

## 7. When you still need a style object

| Situation | Why | Example |
| --- | --- | --- |
| Header, tab bar and drawer options | They are settings, not components, so they have no `className` | `headerStyle: { backgroundColor: "#4338ca" }` |
| Colour props | They ask for a colour value, not a class | `placeholderTextColor="#94a3b8"` |
| A number known only while the app runs | Tailwind can't create that class in advance | `style={{ width: progress + "%" }}` |
| Some third-party components | They don't support `className` | Check the library's docs |

Everything else gets `className`.

---

## 8. Project A: Instagram stories

**Goal:** rebuild the stories bar from lecture 5 without a `StyleSheet`.

**Code:** [06a-instagram-stories](../06a-instagram-stories)

<img src="images/05-stories.png" width="340" alt="Instagram style screen with a row of round story icons. New stories have a pink ring and seen stories have a grey ring.">

`src/components/StoryCircle.jsx`

```jsx
import { Text, View } from "react-native";

export default function StoryCircle({ name, color, seen = false }) {
  return (
    <View className="w-20 items-center gap-1.5">
      <View
        className={`h-20 w-20 items-center justify-center rounded-full border-2 ${
          seen ? "border-zinc-600" : "border-pink-500"
        }`}
      >
        <View
          className={`h-[68px] w-[68px] items-center justify-center rounded-full ${color}`}
        >
          <Text className="text-2xl font-bold text-white">{name[0]}</Text>
        </View>
      </View>
      <Text className="text-xs text-white" numberOfLines={1}>
        {name}
      </Text>
    </View>
  );
}
```

The screen draws the row with a horizontal FlatList. See [index.jsx](../06a-instagram-stories/src/app/index.jsx) for the full file.

```jsx
const stories = [
  { id: "1", name: "Rahul", color: "bg-amber-700", seen: false },
  { id: "2", name: "Priya", color: "bg-purple-600", seen: true },
];

<FlatList
  data={stories}
  horizontal
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <StoryCircle name={item.name} color={item.color} seen={item.seen} />
  )}
  showsHorizontalScrollIndicator={false}
  contentContainerClassName="gap-3 px-4"
/>
```

| Code | What it does |
| --- | --- |
| `color: "bg-amber-700"` | The whole class is stored in the data, so Tailwind can find it |
| `seen ? "border-zinc-600" : "border-pink-500"` | Grey ring for seen stories, pink for new ones |
| `h-20` outside, `h-[68px]` inside | The difference leaves a dark gap between the ring and the circle |
| `numberOfLines={1}` with `w-20` | Cuts a long username and adds "…" |

**Challenge:** add "Your story" at the start with a blue + badge. Hint: `absolute bottom-0 right-0`.

---

## 9. Project B: login screen

**Goal:** a login form with two inputs, error messages, show/hide password, and a button that stays disabled until both fields are filled.

**Code:** [06b-login-screen](../06b-login-screen)

<img src="images/06-login-states.png" width="860" alt="Three login screens. Left: empty form with a pale button. Middle: red borders and error messages. Right: correct details and a green welcome message.">

*Left: empty, so the button is disabled. Middle: wrong details. Right: everything is correct.*

### Step 1: A reusable input

`src/components/FormInput.jsx`

```jsx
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
```

| Code | What it does |
| --- | --- |
| `...inputProps` in the brackets | Collects every other prop into one object |
| `{...inputProps}` on TextInput | Passes them all on, so FormInput supports everything TextInput does |
| `error ? "border-red-500" : ...` | The border turns red when there is an error |
| `{error ? <Text>...</Text> : null}` | Shows the message only when there is one |

### Step 2: Check the form

When the button is pressed, we collect the errors in one object:

```jsx
const nextErrors = {};
if (!email.includes("@")) nextErrors.email = "Enter a valid email address";
if (password.length < 6) nextErrors.password = "Use at least 6 characters";

setErrors(nextErrors);
const isValid = Object.keys(nextErrors).length === 0;
```

`Object.keys(nextErrors).length === 0` means "the errors object is empty", so the form is valid.

### Step 3: Keep the form above the keyboard

```jsx
<KeyboardAvoidingView className="flex-1" behavior="padding">
  <ScrollView
    contentContainerClassName="flex-grow justify-center gap-5 p-6"
    keyboardShouldPersistTaps="handled"
  >
```

| Code | What it does |
| --- | --- |
| `KeyboardAvoidingView` | Makes room for the keyboard, so it doesn't cover the inputs |
| `flex-grow justify-center` | Centres a short form, but still lets it scroll |
| `keyboardShouldPersistTaps="handled"` | The first tap on Log in works. Without it, that tap only closes the keyboard |

The other input props to explain in class:

| Prop | What it does |
| --- | --- |
| `secureTextEntry` | Shows dots instead of letters |
| `keyboardType="email-address"` | Opens a keyboard with the @ key |
| `autoCapitalize="none"` | Stops the phone from making the first letter a capital |
| `autoComplete="email"` | Lets the phone suggest a saved email |

The full screen is in [index.jsx](../06b-login-screen/src/app/index.jsx).

> [!CAUTION]
> This form only checks the **shape** of what the user typed. A real app sends the details to a server, and the server decides. Never store passwords in the app's code.

**Challenge:** build a signup screen with name, email, password and confirm password. Reuse FormInput, and show an error when the two passwords are different.

---

## 10. Checkpoint

Answer first, then open the solution.

<details>
<summary>1. Why does <code>text-${size}</code> not work?</summary>

Tailwind reads the file as text and never finds a full class name such as `text-lg`, so it creates no style.

</details>

<details>
<summary>2. Which prop adds padding inside a FlatList?</summary>

`contentContainerClassName`, for example `contentContainerClassName="p-4"`.

</details>

<details>
<summary>3. Why can't the header colour be a Tailwind class?</summary>

The header is set through an options object. It isn't a component, so it has no `className`.

</details>

<details>
<summary>4. How many units is <code>mt-6</code>?</summary>

24, because 6 × 4 = 24.

</details>

<details>
<summary>5. How do you make a button darker while it is pressed?</summary>

Use the `active:` prefix, for example `bg-blue-600 active:bg-blue-800`.

</details>

## Official documentation

- [NativeWind installation](https://www.nativewind.dev/docs/getting-started/installation)
- [Tailwind CSS v3 classes](https://v3.tailwindcss.com/docs/utility-first)
- [KeyboardAvoidingView](https://reactnative.dev/docs/keyboardavoidingview)
- [TextInput](https://reactnative.dev/docs/textinput)

---

**Next:** [Lecture 7, loading real data from an API](../07-fetching-data). Projects: [07a-profile-gallery](../07a-profile-gallery) and [07b-endless-posts](../07b-endless-posts).
