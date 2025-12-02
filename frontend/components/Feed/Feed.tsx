import { PostObj } from "@shared/types/post";
import { isPostObj } from "@shared/types/check/post";
import Post from "components/Post/Post";
import { ReduxRootState } from "context/redux/store";
import { useEffect } from "react";
import { FlatList, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "context/redux/Feed/FeedSlice";

export default function Feed() {
  const dispatch = useDispatch();
  const { posts, fetching, scrollPos } = useSelector(
    (store: ReduxRootState) => store.Feed
  );

  useEffect(() => {
    // return;
    fetch("http://10.29.92.98:3000/generateFeed", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userID: Math.random().toString(36).substring(2),
        postsAfterMS: Date.now(),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const validPosts: PostObj[] = [];
        for (const post of data.posts) {
          try {
            isPostObj(post);
            console.log('oandwo');
            validPosts.push(post);
            console.log('aod!!')
          } catch {
            console.error("found invalid post", post);
            continue;
          }
        }

        dispatch(setPosts(validPosts));
        console.log('oooo');
      })
      .catch((err) => {
        console.log('sum wen wrong', (err as Error).message)
      });
  }, []);

  console.log('\n\nhello?', posts.length);

  return (
    <FlatList
      style={{flex: 1, width: '100%'}}
      data={posts}
      renderItem={(FL_Item) => {
        return <Post post={FL_Item.item} />;
      }}
      keyExtractor={(post) => {
        return `${post.date}-${post.userID}`;
      }}
      ItemSeparatorComponent={() => {
        return <View style={{width: 1, height: 8}} />
      }}
    />
  );
}
