# Lecture 8: Navigation and file-based routing

By the end of this lecture you can add screens by creating files, link between them, move from code after a check, and go back safely.

**Before you start:** you should know components, props and `map` (lecture 5) and Tailwind classes (lecture 6).

| Part | What you do |
| --- | --- |
| [1. What is navigation?](#1-what-is-navigation) | See screens as a stack |
| [2. Files become screens](#2-files-become-screens) | Learn how addresses work |
| [3. Link: move on a tap](#3-link-move-on-a-tap) | Make text and cards open screens |
| [4. router: move from code](#4-router-move-from-code) | Navigate after a check |
| [5. Project: Campus Hub](#5-project-campus-hub) | Build an app with seven screens |
| [6. Common mistakes](#6-common-mistakes) | Fix the usual bugs |
| [7. Checkpoint](#7-checkpoint) | Test yourself |

---

## 1. What is navigation?

So far our apps had one screen. Real apps have many, and **navigation** is how the user moves between them.

**Think of a stack of papers.** Opening a screen puts a new paper on top. Going back removes the top paper, and you see the one below it.

```mermaid
flowchart LR
  A["Home"] -->|"open Others"| B["Others<br/>Home"]
  B -->|"open Privacy"| C["Privacy<br/>Others<br/>Home"]
  C -->|"go back"| D["Others<br/>Home"]
```

*The top line in each box is the screen the user sees.*

This is called **stack navigation**. There are three more patterns, which come later:

| Pattern | Used for | Lecture |
| --- | --- | --- |
| **Stack** | Going deeper, such as a list and then its details | 8 to 12 |
| **Modal** | A short task on top of the current screen | 11 |
| **Tabs** | 3 to 5 main sections, always visible | 13 |
| **Drawer** | A side menu for many sections | 14 |

---

## 2. Files become screens

We use **Expo Router**. Its main idea is simple: **every file inside `src/app/` is a screen, and the file's path is its address.** There is no list of screens to maintain.

| File | Address |
| --- | --- |
| `src/app/index.jsx` | `/` |
| `src/app/feed.jsx` | `/feed` |
| `src/app/others/index.jsx` | `/others` |
| `src/app/others/privacy.jsx` | `/others/privacy` |
| `src/app/_layout.jsx` | No address. It wraps the screens |

### The rules

1. Every screen file must `export default` a component.
2. `index.jsx` is the main screen of its folder.
3. Use **lowercase** file names. Addresses are case-sensitive, so `Feed.jsx` opens at `/Feed` but not at `/feed`.
4. Components and data do **not** go in `src/app/`. Put them in `src/components/` and `src/data/`, or Expo Router will treat them as screens.

### The layout file

`src/app/_layout.jsx`

```jsx
import { Stack } from "expo-router";
import "../../global.css";

export default function RootLayout() {
  return <Stack />;
}
```

`<Stack />` gives us the stack from section 1, with a header and a Back arrow. Lecture 11 explains layouts in detail.

---

## 3. Link: move on a tap

```jsx
import { Link } from "expo-router";

<Link href="/feed" className="text-lg text-blue-600">Open feed</Link>
```

`href` is the address of the screen to open. It's the same idea as `<a href>` on the web.

### Make a whole card tappable

A plain `Link` behaves like text. For a card or a button, add `asChild` and put **one** Pressable inside:

```jsx
<Link href="/feed" asChild>
  <Pressable className="rounded-2xl bg-white p-4 active:bg-blue-50">
    <Text className="text-lg font-bold">Feed</Text>
    <Text className="text-slate-500">Latest posts from your batch</Text>
  </Pressable>
</Link>
```

`asChild` means: "Don't draw your own text. Give the link behaviour to my child."

> [!WARNING]
> **Always start `href` with `/`.** Without it, the address can come out wrong. We tested `href="students/102"` from the student list, and the browser address became `/students/students/102`. That page breaks when you refresh it.

---

## 4. router: move from code

Use `Link` when a tap always opens the same screen. Use `router` when something must happen **first**, such as checking a form or waiting for a server.

```jsx
import { useRouter } from "expo-router";

const router = useRouter();

router.push("/feed");
```

| Method | What it does | Example |
| --- | --- | --- |
| `router.push(href)` | Puts a new screen on top | Open details |
| `router.replace(href)` | Swaps the current screen for another, so Back skips it | After a payment is done |
| `router.back()` | Removes the top screen | A Cancel button |
| `router.canGoBack()` | Tells you if there is a screen to go back to | Check before calling `back()` |

**Link or router?**

```mermaid
flowchart TD
  A{"Does something need to<br/>happen before moving?"} -->|No| B["Use Link"]
  A -->|"Yes: check, save or wait"| C["Use router"]
```

> [!WARNING]
> `onPress={router.push("/feed")}` moves away while the screen is still being drawn. Write `onPress={() => router.push("/feed")}`.

---

## 5. Project: Campus Hub

**Goal:** an app with a home menu, a folder of screens, and a search box that opens a screen by name.

**Code:** [08-campus-hub](../08-campus-hub)

```txt
src/
  app/
    _layout.jsx
    index.jsx            /
    feed.jsx             /feed
    search.jsx           /search
    me.jsx               /me
    others/
      index.jsx          /others
      privacy.jsx        /others/privacy
      analysis.jsx       /others/analysis
  components/
    MenuCard.jsx
```

### Step 1: Menu card and home screen

<img src="images/01-tap-a-card.png" width="560" alt="Left: the home screen with four cards named Feed, Search, My profile and Others. Right: the Feed screen with a Back arrow in the header.">

*Tapping the Feed card opens the Feed screen. The Back arrow appears by itself.*

`src/components/MenuCard.jsx`

```jsx
import { Link } from "expo-router";
import { Pressable, Text } from "react-native";

export default function MenuCard({ href, title, subtitle }) {
  return (
    <Link href={href} asChild>
      <Pressable className="rounded-2xl bg-white p-4 active:bg-blue-50">
        <Text className="text-lg font-bold text-slate-900">{title}</Text>
        <Text className="text-slate-500">{subtitle}</Text>
      </Pressable>
    </Link>
  );
}
```

`src/app/index.jsx`

```jsx
import { ScrollView, Text } from "react-native";
import MenuCard from "../components/MenuCard";

const menu = [
  { href: "/feed", title: "Feed", subtitle: "Latest posts from your batch" },
  { href: "/search", title: "Search", subtitle: "Jump to any screen by name" },
  { href: "/me", title: "My profile", subtitle: "Your name and batch" },
  { href: "/others", title: "Others", subtitle: "Privacy and analysis" },
];

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-slate-100" contentContainerClassName="gap-3 p-4">
      <Text className="text-3xl font-extrabold text-slate-900">Campus Hub</Text>
      {menu.map((item) => (
        <MenuCard key={item.href} {...item} />
      ))}
    </ScrollView>
  );
}
```

| Code | What it does |
| --- | --- |
| `{...item}` | Passes every field of the object as a prop. It's the same as `href={item.href} title={item.title} subtitle={item.subtitle}` |
| `key={item.href}` | Every address is different, so it works as a key |
| `menu` array | A new menu item is one new line, with no new JSX |

### Step 2: A simple screen

`src/app/feed.jsx`

```jsx
import { Text, View } from "react-native";

export default function FeedScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white p-6">
      <Text className="text-3xl font-bold text-blue-600">Feed</Text>
      <Text className="mt-2 text-slate-600">Your latest posts appear here.</Text>
    </View>
  );
}
```

That's all it takes. Save the file and `/feed` exists.

### Step 3: A folder of screens

<img src="images/02-folder-screens.png" width="560" alt="Left: the Others screen with cards for Privacy and Analysis. Right: the Privacy screen.">

`src/app/others/index.jsx`

```jsx
import { View } from "react-native";
import MenuCard from "../../components/MenuCard";

export default function OthersScreen() {
  return (
    <View className="flex-1 gap-3 bg-slate-100 p-4">
      <MenuCard href="/others/privacy" title="Privacy" subtitle="What we store" />
      <MenuCard href="/others/analysis" title="Analysis" subtitle="Your weekly activity" />
    </View>
  );
}
```

The import starts with `../../` because this file is one folder deeper: `others`, then `app`, then `src`.

[privacy.jsx](../08-campus-hub/src/app/others/privacy.jsx) and [analysis.jsx](../08-campus-hub/src/app/others/analysis.jsx) are simple screens like Feed.

> [!NOTE]
> The headers show raw names such as `others/privacy`. That's normal for now. We set proper titles in lecture 11.

### Step 4: Search, using router

<img src="images/03-search.png" width="860" alt="Left: searching for library shows the message No screen called library. Middle: profile is typed in the box. Right: the profile screen has opened.">

*Left: an unknown name shows an error and nobody moves. Middle and right: a known name opens its screen.*

`src/app/search.jsx`

```jsx
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

const screens = { feed: "/feed", profile: "/me", privacy: "/others/privacy" };

export default function SearchScreen() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleGo = () => {
    const href = screens[text.trim().toLowerCase()];
    if (!href) {
      setError(`No screen called "${text}"`);
      return;
    }
    setError("");
    router.push(href);
  };

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <TextInput
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleGo}
        placeholder="Try: feed, profile, privacy"
        placeholderTextColor="#94a3b8"
        autoCapitalize="none"
        className="rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900"
      />
      {error ? <Text className="text-red-600">{error}</Text> : null}
      <Pressable onPress={handleGo} className="items-center rounded-xl bg-blue-600 py-3 active:bg-blue-800">
        <Text className="font-bold text-white">Go</Text>
      </Pressable>
    </View>
  );
}
```

| Code | What it does |
| --- | --- |
| `screens` object | Connects a word to an address |
| `text.trim().toLowerCase()` | "  Profile " and "profile" both work |
| `if (!href) { ... return; }` | An unknown word gives `undefined`. We show an error and stop |
| `router.push(href)` | Runs only when the check has passed |
| `onSubmitEditing={handleGo}` | The Enter key on the keyboard works too |

**Why not `Link` here?** A `Link` moves as soon as it's tapped. Here we must check the word first.

### Step 5: Going back safely

`src/app/me.jsx`

```jsx
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function ProfileScreen() {
  const router = useRouter();

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white p-6">
      <Text className="text-3xl font-bold text-blue-600">Asha Verma</Text>
      <Text className="text-slate-600">React Native batch</Text>
      <Pressable onPress={goBack} className="rounded-xl border border-blue-600 px-6 py-3 active:bg-blue-50">
        <Text className="font-bold text-blue-600">Go back</Text>
      </Pressable>
    </View>
  );
}
```

**When is there nothing to go back to?** When someone opens `/me` directly, for example from a shared link. The stack has only that screen, so we send them home instead.

**Challenge:** add a `library.jsx` screen, a menu card for it, and the word "library" to the search. Count how many existing files you had to change.

---

## 6. Common mistakes

| What you see | Reason | Fix |
| --- | --- | --- |
| "Unmatched Route" | No file matches that address | Check spelling and capital letters |
| A warning about a missing default export | A screen file has no `export default`, or a component is inside `src/app/` | Add it, or move the component to `src/components/` |
| The card doesn't react to taps | `asChild` is missing, or there is more than one child | One Pressable inside `Link asChild` |
| "Unable to resolve module ../components/..." | Wrong number of `../` | Add one `../` for each folder you go up |
| It moves without a tap | `onPress={router.push(...)}` | Wrap it: `() => router.push(...)` |
| No Tailwind styles | `global.css` isn't imported in the root layout | Import it in `src/app/_layout.jsx` |

---

## 7. Checkpoint

Answer first, then open the solution.

<details>
<summary>1. Which file opens at <code>/courses/react</code>?</summary>

`src/app/courses/react.jsx`. A file at `src/app/courses/react/index.jsx` would work too, but don't create both.

</details>

<details>
<summary>2. What is the difference between <code>push</code> and <code>replace</code>?</summary>

`push` puts a screen on top, so Back returns to the old one. `replace` swaps the current screen, so Back skips it.

</details>

<details>
<summary>3. When do you use <code>router</code> instead of <code>Link</code>?</summary>

When something must happen before moving, such as a check, a save or a wait.

</details>

<details>
<summary>4. Why must <code>MenuCard.jsx</code> stay out of <code>src/app/</code>?</summary>

Every file in `src/app/` becomes a screen. MenuCard is only a piece of a screen.

</details>

<details>
<summary>5. The user is on Privacy, opened from Others, opened from Home. How many times must they press Back to reach Home?</summary>

Two times: Privacy to Others, then Others to Home.

</details>

## Official documentation

- [Expo Router core concepts](https://docs.expo.dev/router/basics/core-concepts/)
- [Navigation](https://docs.expo.dev/router/basics/navigation/)
- [Route notation](https://docs.expo.dev/router/basics/notation/)

---

**Previous:** [Lecture 7, loading data from an API](../07-fetching-data) · **Next:** [Lecture 9, dynamic routes](../09-dynamic-routes). Projects: [09a-posts-feed](../09a-posts-feed), [09b-student-directory](../09b-student-directory) and [09c-course-lessons](../09c-course-lessons)
