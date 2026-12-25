# Lecture 7: Loading data from an API

By the end of this lecture you can load real data from the internet, show the right screen while it loads or fails, refresh it, and load more as the user scrolls.

**Before you start:** you should know `useState`, FlatList and props (lecture 5) and Tailwind classes (lecture 6).

| Part | What you do |
| --- | --- |
| [1. What is an API?](#1-what-is-an-api) | Understand where data comes from |
| [2. fetch, step by step](#2-fetch-step-by-step) | Send a request and read the reply |
| [3. useEffect: when to send it](#3-useeffect-when-to-send-it) | Avoid the endless loop |
| [4. Four states, four screens](#4-four-states-four-screens) | Handle loading, error, empty and ready |
| [5. Project A: profile gallery](#5-project-a-profile-gallery) | Load 12 people and refresh the list |
| [6. Project B: endless posts](#6-project-b-endless-posts) | Load more while scrolling |
| [7. Common mistakes](#7-common-mistakes) | Fix the usual bugs |
| [8. Checkpoint](#8-checkpoint) | Test yourself |

---

## 1. What is an API?

Until now, our data was written inside the app. To change it, you had to release a new version. Real apps ask a **server** for the data, so it can change at any time.

**An API is like a waiter.** You (the app) give an order. The waiter takes it to the kitchen (the server) and brings back the food (the data). You never enter the kitchen.

```mermaid
sequenceDiagram
  participant App
  participant API as Server (API)
  App->>API: Request: give me 12 people
  Note over App: Show a spinner while waiting
  API-->>App: Response: status 200 and JSON data
  Note over App: Save it in state, screen redraws
```

The reply usually comes as **JSON**, which is text that looks like JavaScript objects and arrays:

```json
{
  "results": [
    {
      "name": { "first": "Asha", "last": "Verma" },
      "email": "asha.verma@example.com"
    }
  ]
}
```

**See one now:** open <https://randomuser.me/api/?results=2> in your browser. That's what your app will receive.

---

## 2. fetch, step by step

`fetch` sends the request. It's built in, so there is nothing to install.

```js
const API = "https://randomuser.me/api/?results=12";

async function fetchUsers() {
  const response = await fetch(API);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  const data = await response.json();
  return data.results;
}
```

| Line | What it does |
| --- | --- |
| `async function` | Marks a function that will wait for something |
| `await fetch(API)` | Sends the request and waits for the reply. The app stays usable meanwhile |
| `response.ok` | `true` when the status code is from 200 to 299, which means success |
| `throw new Error(...)` | Stops here and jumps to the nearest `catch` |
| `await response.json()` | Reads the reply and turns the JSON text into objects |
| `data.results` | The part we need. Every API has its own shape |

> [!TIP]
> Using a new API? Print the reply once with `console.log(data)` and look at its shape in the terminal before you write the screen.

> [!WARNING]
> **`fetch` does not fail on a 404 or a 500.** It only fails when no reply comes, for example without internet. If you skip the `response.ok` check, an error page is treated as good data and the app breaks later, in a confusing place.

---

## 3. useEffect: when to send it

This looks right, but never do it:

```jsx
export default function ProfileGallery() {
  const [users, setUsers] = useState([]);

  fetchUsers().then(setUsers); // Wrong: runs on every render

  return <Text>{users.length} people</Text>;
}
```

```mermaid
flowchart LR
  A[Screen renders] --> B[fetch runs]
  B --> C[setUsers saves data]
  C --> A
```

Saving the data redraws the screen, which fetches again, which redraws again. It never stops.

`useEffect` runs code **after** the screen is drawn, and lets you choose when it should run again:

```jsx
useEffect(() => {
  load();
}, []);
```

| Second argument | The effect runs |
| --- | --- |
| `[]` | Once, when the screen opens |
| `[page]` | When the screen opens, and again each time `page` changes |
| Left out | After every render. For fetching, this is the endless loop again |

---

## 4. Four states, four screens

Most beginners build only the last screen. Users on a slow network see the other three.

<img src="images/01-four-states.png" width="900" alt="Four versions of the same screen. Loading shows a spinner. Error shows a message and a Try again button. Empty says No profiles yet. Ready shows a list of people.">

*From left: loading, error, empty, ready.*

| State | When | What to show |
| --- | --- | --- |
| **Loading** | Waiting for the reply | A spinner: `<ActivityIndicator />` |
| **Error** | No internet, or a server problem | A message and a **Try again** button |
| **Empty** | It worked, but there is nothing to show | A short message, using `ListEmptyComponent` |
| **Ready** | It worked and there is data | The list |

Keep the state in **one** value:

```jsx
const [status, setStatus] = useState("loading"); // loading | ready | error
```

> [!TIP]
> Why not use two values, `isLoading` and `isError`? Because both could be `true` at once, and then which screen do you show? One value can't contradict itself.

Empty isn't a separate status. It's "ready" with a list of length 0, and FlatList handles that for you.

---

## 5. Project A: profile gallery

**Goal:** load 12 people from the internet, with a spinner, an error screen with retry, and pull to refresh.

**Code:** [07a-profile-gallery](../07a-profile-gallery)

### Step 1: The card

`src/components/ProfileCard.jsx`

```jsx
import { Image, Text, View } from "react-native";

export default function ProfileCard({ user }) {
  return (
    <View className="flex-row items-center gap-3 rounded-xl bg-white p-3">
      <Image
        source={{ uri: user.picture.medium }}
        className="h-14 w-14 rounded-full bg-slate-200"
      />
      <View className="flex-1">
        <Text className="text-base font-bold text-slate-900">
          {user.name.first} {user.name.last}
        </Text>
        <Text className="text-slate-500" numberOfLines={1}>
          {user.email}
        </Text>
      </View>
    </View>
  );
}
```

| Code | What it does |
| --- | --- |
| `source={{ uri: ... }}` | Loads a picture from the internet |
| `h-14 w-14` | A picture from the internet needs a size, or it won't appear |
| `bg-slate-200` | Shows a grey circle until the photo arrives |

### Step 2: Load the data

Put `fetchUsers` from section 2 **above** the component. It only gets data and knows nothing about the screen, so it's easy to reuse.

Inside the component:

```jsx
const [users, setUsers] = useState([]);
const [status, setStatus] = useState("loading");

const load = async () => {
  try {
    setUsers(await fetchUsers());
    setStatus("ready");
  } catch {
    setStatus("error");
  }
};

useEffect(() => {
  load();
}, []);
```

If any line inside `try` fails, JavaScript jumps to `catch`. So both problems, no internet and a bad status code, end up on the error screen.

### Step 3: Loading and error screens

```jsx
if (status === "loading") {
  return (
    <View className="flex-1 items-center justify-center gap-3 bg-slate-100">
      <ActivityIndicator size="large" color="#2563eb" />
      <Text className="text-slate-600">Loading profiles...</Text>
    </View>
  );
}
```

This is an **early return**: the component stops here, and the code below runs only when the status is something else. The error screen works the same way, with a button that calls `retry`:

```jsx
const retry = () => {
  setStatus("loading");
  load();
};
```

### Step 4: The list with pull to refresh

```jsx
const [refreshing, setRefreshing] = useState(false);

const refresh = async () => {
  setRefreshing(true);
  await load();
  setRefreshing(false);
};
```

```jsx
<FlatList
  className="flex-1 bg-slate-100"
  contentContainerClassName="gap-3 p-4"
  data={users}
  keyExtractor={(user) => user.login.uuid}
  renderItem={({ item }) => <ProfileCard user={item} />}
  ListEmptyComponent={<Text className="text-center text-slate-500">No profiles yet.</Text>}
  refreshing={refreshing}
  onRefresh={refresh}
/>
```

| Code | What it does |
| --- | --- |
| `user.login.uuid` | A unique ID that comes with each person. Don't use the index, because the people change after a refresh |
| `onRefresh` | Runs when the user pulls the list down |
| `refreshing` | Shows the small spinner at the top while it is `true` |

**Why is `refreshing` separate from `status`?** During a refresh, the old list should stay visible. Setting `status` to `"loading"` would replace it with the full-screen spinner.

The complete screen is in [index.jsx](../07a-profile-gallery/src/app/index.jsx).

### Test every state

| To see | Do this |
| --- | --- |
| Loading | Reload the app and watch closely |
| Error | Change the URL to `https://randomuser.me/apiii/`, then reload. It gives a 404 |
| Empty | In `fetchUsers`, change `return data.results` to `return []` |
| Ready | Undo both changes |

> [!NOTE]
> Don't test the empty screen with `results=0`. This API sends one person even when you ask for zero.

**Challenge:** if a refresh fails, the whole list is replaced by the error screen. Keep the old list and show a small message above it instead.

---

## 6. Project B: endless posts

**Goal:** load 10 posts, then 10 more each time the user gets near the bottom, and stop when there are no more.

**Code:** [07b-endless-posts](../07b-endless-posts)

<img src="images/02-endless-scroll.png" width="560" alt="Left: a list of posts ending at post 10 with a spinner below. Right: the list ends at post 100 with the text You have seen every post.">

*Left: page 2 is loading. Right: there are no more posts.*

### Why load in pages?

A real feed has thousands of posts. Loading them all is slow and wastes the user's data. So we ask for one **page** at a time:

| Address | You get |
| --- | --- |
| [`/posts?_page=1&_limit=10`](https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10) | Posts 1 to 10 |
| [`/posts?_page=2&_limit=10`](https://jsonplaceholder.typicode.com/posts?_page=2&_limit=10) | Posts 11 to 20 |
| [`/posts?_page=11&_limit=10`](https://jsonplaceholder.typicode.com/posts?_page=11&_limit=10) | An empty list, because there are only 100 posts |

The names `_page` and `_limit` belong to this API. Others use different names, so check their documentation.

### The idea

```mermaid
flowchart LR
  A[User nears the bottom] --> B[page goes up by 1]
  B --> C[Effect fetches that page]
  C --> D[New posts join the list]
  D --> A
```

### The full code

`src/app/index.jsx`

```jsx
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

const PAGE_SIZE = 10;

export default function EndlessPosts() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPage() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${PAGE_SIZE}`,
        );
        if (!response.ok) throw new Error("Request failed");
        const newPosts = await response.json();

        if (!active) return;
        setPosts((previous) => (page === 1 ? newPosts : [...previous, ...newPosts]));
        setHasMore(newPosts.length === PAGE_SIZE);
      } catch {
        if (active) setError("Could not load more posts.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPage();
    return () => {
      active = false;
    };
  }, [page]);

  const loadMore = () => {
    if (loading || !hasMore || error) return;
    setLoading(true);
    setPage(page + 1);
  };

  return (
    <FlatList
      className="flex-1 bg-slate-100"
      contentContainerClassName="gap-3 p-4"
      data={posts}
      keyExtractor={(post) => String(post.id)}
      renderItem={({ item }) => (
        <View className="gap-1 rounded-xl bg-white p-4">
          <Text className="font-bold text-blue-600">Post {item.id}</Text>
          <Text className="text-base font-bold capitalize text-slate-900">{item.title}</Text>
          <Text className="text-slate-600" numberOfLines={2}>
            {item.body}
          </Text>
        </View>
      )}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        <View className="items-center py-4">
          {loading ? <ActivityIndicator color="#2563eb" /> : null}
          {error ? <Text className="text-red-600">{error}</Text> : null}
          {!hasMore ? <Text className="text-slate-500">You have seen every post</Text> : null}
        </View>
      }
    />
  );
}
```

| Code | What it does |
| --- | --- |
| `useEffect(..., [page])` | Runs again whenever `page` changes. Changing the number loads the data |
| `[...previous, ...newPosts]` | Keeps the old posts and adds the new ones after them |
| `newPosts.length === PAGE_SIZE` | Fewer than 10 posts means we reached the end |
| `if (loading \|\| !hasMore \|\| error) return` | A guard. `onEndReached` can run several times, and this stops double requests |
| `onEndReachedThreshold={0.5}` | Starts loading when the end is half a screen away |
| `finally` | Runs after success **and** after an error, so the spinner always stops |
| `ListFooterComponent` | Shows the spinner, the error or the "end" message below the last post |

**What is `active` for?** If the user leaves the screen before the reply arrives, the returned function runs and sets `active` to `false`. The late reply is then ignored. This is called **cleanup**.

**Challenge:** after an error, there is no way to continue. Add a "Try again" button to the footer.

---

## 7. Common mistakes

| What you see | Reason | Fix |
| --- | --- | --- |
| The terminal shows requests without end | `fetch` is outside `useEffect`, or `[]` is missing | Section 3 |
| "Cannot read property 'first' of undefined" | The data has a different shape than you expected | `console.log(data)` and check |
| Spinner never stops | `setStatus` is missing in `catch` | Set the status in both `try` and `catch` |
| Pictures don't appear | No size on the Image | Add `h-14 w-14` |
| "Encountered two children with the same key" | The same page was loaded twice | Keep the guard in `loadMore` |

---

## 8. Checkpoint

Answer first, then open the solution.

<details>
<summary>1. What does <code>await</code> do?</summary>

It waits for the result before going to the next line. The rest of the app keeps working meanwhile.

</details>

<details>
<summary>2. The server replies with status 500. Does <code>fetch</code> throw an error?</summary>

No. A reply arrived, so for `fetch` it worked. That's why we check `response.ok` ourselves.

</details>

<details>
<summary>3. When does <code>useEffect(..., [page])</code> run?</summary>

Once when the screen opens, and again every time `page` changes.

</details>

<details>
<summary>4. Why is there no <code>"empty"</code> status in our code?</summary>

Empty is a successful reply with zero items. `ListEmptyComponent` shows the message automatically.

</details>

<details>
<summary>5. Why do we write <code>[...previous, ...newPosts]</code> and not just <code>newPosts</code>?</summary>

`newPosts` alone would replace the list, and the posts above would disappear.

</details>

**Homework:** add a search box above the profile gallery that filters by name. You built the same thing with contacts in lecture 5.

## Official documentation

- [Networking in React Native](https://reactnative.dev/docs/network)
- [useEffect](https://react.dev/reference/react/useEffect)
- [FlatList](https://reactnative.dev/docs/flatlist)
- [ActivityIndicator](https://reactnative.dev/docs/activityindicator)

---

**Previous:** [Lecture 6, NativeWind](../06-nativewind) · **Next:** [Lecture 8, navigation](../08-navigation). Project: [08-campus-hub](../08-campus-hub)
