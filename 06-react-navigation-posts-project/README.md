# Campus Feed · Dynamic routes with Expo Router

From this module folder, run `npm ci` and `npm start`. Press `a` to open the running Android emulator.

## Try it

1. From Home, tap **Go to Feed**. The list uses the five sample records in `src/data/posts.js`.
2. Tap **Room change**. The link opens `/posts/1` and displays the room announcement.
3. Go back and tap **Weekend challenge**. The same screen opens at `/posts/2` with different content.
4. The original **Go to All Posts** path also leads to this list.

## How the ID travels

The list sends the tapped item's ID using `href={{ pathname: "/posts/[id]", params: { id: item.id } }}`. The file `src/app/posts/[id].jsx` matches that path. Inside it, `useLocalSearchParams()` reads the ID and `posts.find((item) => item.id === id)` selects the record. The sample IDs are strings so the comparison matches the route parameter.

| Example path | Expected result |
| --- | --- |
| `/posts/1` | Room change |
| `/posts/2` | Weekend challenge |
| `/posts/999` | Post unavailable, with a link back to the feed |

**Practice:** Add a sixth record with ID `"6"`. Tap its title in the feed and check that the existing details screen shows the new body.
