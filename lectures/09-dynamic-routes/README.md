# Lecture 9: Dynamic routes

By the end of this lecture you can use one file to show thousands of different items, read values from the address, handle an item that doesn't exist, and filter a list through the address.

**Before you start:** you should know `Link`, `router` and how files become screens (lecture 8), and the array methods `find` and `filter` (lecture 5).

| Part | What you do |
| --- | --- |
| [1. The problem](#1-the-problem) | See why one file per item can't work |
| [2. Send a value, read a value](#2-send-a-value-read-a-value) | Learn the two halves of a dynamic route |
| [3. When the item doesn't exist](#3-when-the-item-doesnt-exist) | Stop the app from crashing |
| [4. Project A: posts feed](#4-project-a-posts-feed) | One screen for every post |
| [5. Query parameters](#5-query-parameters) | Add optional extras to an address |
| [6. Project B: student directory](#6-project-b-student-directory) | A filter that lives in the address |
| [7. Project C: course lessons](#7-project-c-course-lessons) | Two values in one address |
| [8. Common mistakes](#8-common-mistakes) | Fix the usual bugs |
| [9. Checkpoint](#9-checkpoint) | Test yourself |

---

## 1. The problem

You have 500 students, and each one needs a profile screen. With what we know so far, you would create `student1.jsx`, `student2.jsx`, `student3.jsx` and so on. A new student would need a new file and a new version of the app.

All 500 screens look the same. Only the data is different. So we want **one screen** that shows whichever student was tapped.

**A dynamic route is a file with a blank in its name.** The square brackets are the blank:

```txt
src/app/students/[id].jsx
```

```mermaid
flowchart LR
  A["/students/101"] --> F["students/[id].jsx"]
  B["/students/102"] --> F
  C["/students/103"] --> F
```

The word inside the brackets is the name you use to read the value:

| File | Address | You receive |
| --- | --- | --- |
| `students/[id].jsx` | `/students/101` | `id` is `"101"` |
| `posts/[slug].jsx` | `/posts/room-change` | `slug` is `"room-change"` |
| `courses/[courseId]/lessons/[lessonId].jsx` | `/courses/js/lessons/intro` | `courseId` is `"js"`, `lessonId` is `"intro"` |

---

## 2. Send a value, read a value

### Send it

The list screen puts the ID in the address. There are two ways to write it:

```jsx
// Short
<Link href={`/students/${item.id}`}>Open</Link>

// Long: the file name and the values are separate
<Link href={{ pathname: "/students/[id]", params: { id: item.id } }}>Open</Link>
```

Use the short one for simple IDs. The long one also takes care of spaces and special characters in the value.

### Read it

The dynamic screen reads the ID and finds the matching item:

```jsx
import { useLocalSearchParams } from "expo-router";

const { id } = useLocalSearchParams();
const student = students.find((item) => item.id === id);
```

> [!WARNING]
> **Values from the address are always strings.** If your data has the number `101`, then `101 === "101"` is `false` and nothing is ever found. Store IDs as strings, or compare with `String(item.id) === id`.

> [!TIP]
> **Send only the ID, never the whole object.** The address must be enough to build the screen. Then the screen also works when someone opens it from a shared link.

---

## 3. When the item doesn't exist

`find` returns `undefined` when nothing matches, and `undefined.name` crashes the app. This is not rare: posts get deleted and people save old links.

**Way 1: stop early.** Good when the whole screen changes.

```jsx
if (!post) return <Text>Post not found</Text>;
```

**Way 2: use a fallback.** Good for a single value.

```jsx
student?.name ?? "Student not found"
```

| Symbol | What it does |
| --- | --- |
| `?.` | If `student` is missing, stop and give `undefined` instead of crashing |
| `??` | If the left side is missing, use the right side |

---

## 4. Project A: posts feed

**Goal:** a list of campus posts. Tapping one opens its details, and every post uses the same file.

**Code:** [09a-posts-feed](../09a-posts-feed)

<img src="images/01-posts.png" width="860" alt="Three screens. The address slash posts shows a list of four posts. Slash posts slash 2 shows the Weekend challenge post. Slash posts slash 999 says No post with ID 999.">

*The dark bar shows the address. Middle and right are the same file with a different ID.*

```txt
src/
  app/
    _layout.jsx
    index.jsx            /
    posts/
      index.jsx          /posts
      [id].jsx           /posts/1, /posts/2, ...
  data/
    posts.js
```

### Step 1: The data

`src/data/posts.js`

```js
export const posts = [
  { id: "1", title: "Room change", body: "Today's React Native class meets in Lab 2." },
  { id: "2", title: "Weekend challenge", body: "Build a profile card and share it on Monday." },
  { id: "3", title: "Project demos", body: "Each team has five minutes to present on Friday." },
  { id: "4", title: "Study group", body: "Meet in the library to practise JavaScript." },
];
```

The IDs are strings on purpose. Data goes in `src/data/`, not in `src/app/`.

### Step 2: The list

`src/app/posts/index.jsx`

```jsx
import { Link } from "expo-router";
import { FlatList, Pressable, Text } from "react-native";
import { posts } from "../../data/posts";

export default function PostList() {
  return (
    <FlatList
      className="flex-1 bg-white"
      contentContainerClassName="gap-3 p-4"
      data={posts}
      keyExtractor={(post) => post.id}
      renderItem={({ item }) => (
        <Link href={{ pathname: "/posts/[id]", params: { id: item.id } }} asChild>
          <Pressable className="rounded-xl bg-indigo-50 p-4 active:bg-indigo-100">
            <Text className="text-lg font-semibold text-indigo-900">{item.title}</Text>
          </Pressable>
        </Link>
      )}
    />
  );
}
```

### Step 3: The details screen

`src/app/posts/[id].jsx` (type the square brackets in the file name)

```jsx
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { posts } from "../../data/posts";

export default function PostDetails() {
  const { id } = useLocalSearchParams();
  const post = posts.find((item) => item.id === id);

  if (!post) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-white p-6">
        <Stack.Screen options={{ title: "Not found" }} />
        <Text className="text-lg text-slate-700">No post with ID {id}</Text>
        <Link href="/posts" className="font-bold text-indigo-600">
          See all posts
        </Link>
      </View>
    );
  }

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <Stack.Screen options={{ title: post.title }} />
      <Text className="text-2xl font-bold text-slate-900">{post.title}</Text>
      <Text className="text-lg text-slate-700">{post.body}</Text>
    </View>
  );
}
```

| Code | What it does |
| --- | --- |
| `useLocalSearchParams()` | Gives the values from the address |
| `if (!post)` | Handles a missing post before the code below uses `post.title` |
| `<Stack.Screen options={{ title: post.title }} />` | Sets the header title. It draws nothing on the screen itself |

The home screen is only a button: [index.jsx](../09a-posts-feed/src/app/index.jsx).

**Try it:** press `w` to open the app in the browser, then type `/posts/3` and `/posts/999` in the address bar.

**Challenge:** load the posts from `https://jsonplaceholder.typicode.com/posts`, as in lecture 7. The IDs there are numbers. What must you change?

---

## 5. Query parameters

Everything after `?` in an address is an optional extra:

```txt
/students?course=React
```

| | Dynamic segment | Query parameter |
| --- | --- | --- |
| **Looks like** | `/students/101` | `/students?course=React` |
| **Answers** | **Which** item? | **How** should the list look? |
| **Needed?** | Always | No, so give it a default value |
| **Needs a special file name?** | Yes, `[id].jsx` | No |

You read both in the same way:

```jsx
const { course = "All" } = useLocalSearchParams();
```

`= "All"` is used when the address has no `course`.

To change it without leaving the screen:

```jsx
router.setParams({ course: "React" });
```

---

## 6. Project B: student directory

**Goal:** a student list with filter buttons. The chosen filter is kept in the address, so a filtered list can be linked to directly.

**Code:** [09b-student-directory](../09b-student-directory)

<img src="images/02-students.png" width="860" alt="Three screens. Slash students shows everyone. Slash students question mark course equals React Native shows two students. Slash students slash 101 shows the profile of Aditi.">

### Step 1: Link to a filtered list

From [the home screen](../09b-student-directory/src/app/index.jsx):

```jsx
<Link href="/students?course=React Native" asChild>
```

This opens the list with the filter already chosen.

### Step 2: The list with filters

`src/app/students/index.jsx`

```jsx
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { students } from "../../data/students";

const filters = ["All", "React Native", "JavaScript", "React"];

export default function StudentList() {
  const router = useRouter();
  const { course = "All" } = useLocalSearchParams();
  const visible = course === "All" ? students : students.filter((s) => s.course === course);

  return (
    <View className="flex-1 bg-white">
      <View className="flex-row flex-wrap gap-2 p-4">
        {filters.map((name) => (
          <Pressable
            key={name}
            onPress={() => router.setParams({ course: name })}
            className={`rounded-full px-4 py-2 ${course === name ? "bg-blue-600" : "bg-slate-200"}`}
          >
            <Text className={course === name ? "font-bold text-white" : "text-slate-700"}>{name}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerClassName="gap-3 px-4 pb-6"
        renderItem={({ item }) => (
          <Link href={`/students/${item.id}`} asChild>
            <Pressable className="rounded-xl bg-slate-100 p-4 active:bg-slate-200">
              <Text className="text-lg font-bold text-slate-900">{item.name}</Text>
              <Text className="text-slate-600">{item.course}</Text>
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={<Text className="text-slate-500">No students in {course}.</Text>}
      />
    </View>
  );
}
```

| Code | What it does |
| --- | --- |
| `const { course = "All" } = ...` | Reads the filter from the address |
| `visible` | Worked out from `course` each time. We don't store it |
| `router.setParams({ course: name })` | Changes the address, and the screen updates |
| `flex-row flex-wrap` | Buttons that don't fit move to the next line |

**Why is there no `useState`?** The address already remembers the filter. A second copy in state could disagree with it. The bonus: refresh the browser and the filter is still there. With `useState` it would be gone.

### Step 3: The profile

`src/app/students/[id].jsx`

```jsx
import { Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { students } from "../../data/students";

export default function StudentProfile() {
  const { id } = useLocalSearchParams();
  const student = students.find((item) => item.id === id);

  return (
    <View className="flex-1 items-center gap-2 bg-white p-6">
      <Stack.Screen options={{ title: student?.name ?? "Student not found" }} />
      {student ? (
        <>
          <View className="h-24 w-24 items-center justify-center rounded-full bg-blue-600">
            <Text className="text-4xl font-bold text-white">{student.name[0]}</Text>
          </View>
          <Text className="text-2xl font-bold text-slate-900">{student.name}</Text>
          <Text className="text-slate-600">Roll no. {student.id}</Text>
          <Text className="text-slate-600">
            {student.course} · {student.city}
          </Text>
        </>
      ) : (
        <Text className="text-slate-600">No student has ID {id}.</Text>
      )}
    </View>
  );
}
```

`<>` and `</>` are a **Fragment**. It groups several elements without adding an extra View.

> [!WARNING]
> The older version of this project, `07-student-directory`, links with `students/${item.id}` and no `/` at the start. In a browser the address becomes `/students/students/102`. Always start with `/`.

**Challenge:** add a second filter for the city, `?city=Bhopal`, that works together with the course.

---

## 7. Project C: course lessons

**Goal:** both courses have a lesson with the ID `intro`. Use two values to open the right one.

**Code:** [09c-course-lessons](../09c-course-lessons)

<img src="images/03-lessons.png" width="860" alt="Left: two courses with their lessons. Middle: slash courses slash js slash lessons slash intro shows What is JavaScript. Right: slash courses slash react slash lessons slash intro shows What is React.">

*The last part of both addresses is `intro`. The course ID makes the difference.*

Folders can be dynamic too:

```txt
src/app/courses/[courseId]/lessons/[lessonId].jsx
```

### Step 1: The data

`src/data/courses.js`

```js
export const courses = [
  {
    id: "js",
    title: "JavaScript",
    lessons: [
      { id: "intro", title: "What is JavaScript?", text: "The language that runs in every browser." },
      { id: "loops", title: "Loops", text: "Repeat work without repeating code." },
    ],
  },
  {
    id: "react",
    title: "React",
    lessons: [
      { id: "intro", title: "What is React?", text: "A library for building UI from components." },
      { id: "props", title: "Props", text: "Inputs that a parent passes to a component." },
    ],
  },
];
```

Look at the IDs: `intro` appears twice. A lesson ID alone is not enough.

### Step 2: Links with two values

From [index.jsx](../09c-course-lessons/src/app/index.jsx):

```jsx
<Link
  href={{
    pathname: "/courses/[courseId]/lessons/[lessonId]",
    params: { courseId: course.id, lessonId: lesson.id },
  }}
>
  {lesson.title}
</Link>
```

### Step 3: Find the course, then the lesson

`src/app/courses/[courseId]/lessons/[lessonId].jsx`

```jsx
import { Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { courses } from "../../../../data/courses";

export default function LessonScreen() {
  const { courseId, lessonId } = useLocalSearchParams();
  const course = courses.find((item) => item.id === courseId);
  const lesson = course?.lessons.find((item) => item.id === lessonId);

  return (
    <View className="flex-1 gap-3 bg-white p-6">
      <Stack.Screen options={{ title: course?.title ?? "Unknown course" }} />
      <Text className="text-2xl font-bold text-slate-900">{lesson?.title ?? "Lesson not found"}</Text>
      <Text className="text-lg text-slate-700">{lesson?.text ?? `${courseId} / ${lessonId}`}</Text>
    </View>
  );
}
```

| Code | What it does |
| --- | --- |
| `const { courseId, lessonId }` | The names match the brackets in the path |
| `course?.lessons.find(...)` | Looks only inside this course. If the course is missing, it stops safely |
| `../../../../data/courses` | Four folders up: `lessons`, `[courseId]`, `courses`, `app` |

**Challenge:** add a "Next lesson" link. Hint: use `findIndex` to get the position, then add 1. What should happen on the last lesson?

---

## 8. Common mistakes

| What you see | Reason | Fix |
| --- | --- | --- |
| Always "not found", even for real items | The data has number IDs, but the address gives strings | Compare with `String(item.id) === id` |
| "Cannot read property 'title' of undefined" | The item wasn't found | Check for it before using it |
| `id` is `undefined` | The name in the brackets is different from the name you read | `[id].jsx` needs `{ id }`, `[postId].jsx` needs `{ postId }` |
| "Unmatched Route" | The brackets are missing in the file name | Rename the file to `[id].jsx` |
| The address repeats a word, such as `/students/students/102` | `href` doesn't start with `/` | Add the `/` |

---

## 9. Checkpoint

Answer first, then open the solution.

<details>
<summary>1. The file is <code>books/[isbn].jsx</code>. Give one address that opens it, and the name you read.</summary>

For example `/books/9780141439518`. Read it with `const { isbn } = useLocalSearchParams()`.

</details>

<details>
<summary>2. You open <code>/posts/7</code>. What is the type of <code>id</code>?</summary>

A string: `"7"`.

</details>

<details>
<summary>3. Should a search word be a dynamic segment or a query parameter?</summary>

A query parameter, such as `/search?q=react`. It changes how the list looks, and it's optional.

</details>

<details>
<summary>4. Why does <code>/posts/999</code> not show "Unmatched Route"?</summary>

The address **does** match `posts/[id].jsx`. The route exists, but the post doesn't. That's why our screen must check.

</details>

<details>
<summary>5. Why do we search inside the course first in project C?</summary>

Two lessons have the ID `intro`. The course tells us which one is meant.

</details>

**Homework:** add a details screen to the profile gallery from lecture 7. Think about this problem first: that API sends new people every time, so how will the details screen find the right person?

## Official documentation

- [URL parameters](https://docs.expo.dev/router/reference/url-parameters/)
- [Route notation](https://docs.expo.dev/router/basics/notation/)
- [Navigation](https://docs.expo.dev/router/basics/navigation/)

---

**Previous:** [Lecture 8, navigation](../08-navigation) · **Next:** Lecture 10, catch-all routes and the 404 page. Project: [10-course-explorer](../10-course-explorer)
