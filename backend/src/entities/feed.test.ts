import { describe, expect, it } from 'vitest';
import { DBCreate, DBGet } from '../db/db';
import { isPostObj } from '@shared/types/check/post';
import env from '../scripts/env';
import { PostObj } from '@shared/types/post';
import { GetFeed } from './feed';
import { sleep } from '../scripts/tools';

describe('Feed', () => {
  describe('GetFeed', async () => {
    let oldestPost = -1;

    it ('Should get oldest post', async () => {
      const posts = await DBGet('post', undefined, undefined, ['date', 'asc'], 1)
      
      if (posts.length != 0) {
        // create posts after oldest posts so our tests are not interfered by younger posts.
        expect(posts.length).toBe(1);

        const post = posts[0];

        try {
          isPostObj(post);
        } catch {
          throw new Error('Expected post to be valid');
        }

        oldestPost = post.date;
      } else {
        // if no existing posts, then we need not worry about interference
      }
    });

    const PostPlusAmount = 17;
    const PostCount = env.POST_PER_FEED_GENERATION_LIMIT + PostPlusAmount;
    it (`Should populate the DB with ${PostCount} posts older than oldest post`, async () => {
      const batchWrites: Promise<string>[] = [];
      for (let i = 0; i < PostCount; i++) {
        const validPost: PostObj = {
          date: oldestPost - ((i + 1) * 1000),
          message: `${i}`,
          userID: 'nah',
          testing: true
        };

        batchWrites.push(DBCreate('post', validPost));
      }
      await sleep(500);
    });

    let lastPostAge: number = -1;
    it (`Should get ${env.POST_PER_FEED_GENERATION_LIMIT} posts`, async () => {
      const posts = await GetFeed(oldestPost);
      expect(posts.length).toBe(env.POST_PER_FEED_GENERATION_LIMIT);
      lastPostAge = posts[posts.length - 1].date;
    });

    it (`Should get the remaining ${PostPlusAmount} posts from feed`, async () => {
      const posts = await GetFeed(lastPostAge);
      expect(posts.length).toBe(PostPlusAmount);
    });
  });
});
