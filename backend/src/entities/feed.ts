import { PostObj } from "@shared/types/post";
import { DBDeleteWithID, DBGet } from "../db/db";
import env from "../scripts/env";
import { isPostObj } from "@shared/types/check/post";
import { sleep } from "../scripts/tools";

export async function GetFeed(postsAfterMS: number) {
  const feed: PostObj[] = [];
  let requestsMade = 0;
  let outOfPosts = false;

  console.log('oldest post', postsAfterMS);

  while (feed.length < 50 && !outOfPosts && requestsMade < 3) {
    const postsLeftInFeedGeneration = env.POST_PER_FEED_GENERATION_LIMIT - feed.length;
    try {
      const time = feed.length ? feed[feed.length - 1].date : postsAfterMS;
      const posts = await DBGet(
        "post",

        // fetches posts older than last post in feed (or postsAfterMS if feed is empty)
        [['date', '<', time]], 
        'and',
        ["date", "desc"],
        postsLeftInFeedGeneration
      );


      if (posts.length < postsLeftInFeedGeneration) {
        outOfPosts = true;
      }

      // only add posts that are valid.
      const batchDeletePromises: Promise<void>[] = [];
      for (const post of posts) {
        try {
          isPostObj(post);
        } catch {
          // delete async
          batchDeletePromises.push(DBDeleteWithID("post", post.id));
          continue;
        }
        feed.push(post);
      }

      // delete posts that are not valid
      await Promise.all(batchDeletePromises);

      if (outOfPosts) {
        console.log('out of posts');
        break;
      }

      if (feed.length < env.POST_PER_FEED_GENERATION_LIMIT) {
        // encountered invalid posts. deletes them, then waits a while so DB is up to date.
        await sleep(100);
      }
    } catch {}
    requestsMade++;
  }

  return feed;
}
