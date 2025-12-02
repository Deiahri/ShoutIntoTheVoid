import express from "express";
import cors from "cors";
import env from "./scripts/env";
import { DBCreate, DBDeleteAllTestDocuments, DBGetWithID } from "./db/db";
import { isUserObj } from "@shared/types/check/user";
import { isPostObj } from "@shared/types/check/post";
import { GetFeed } from "./entities/feed";
import { PostObj } from "@shared/types/post";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.send({
    online: true,
  });
});

app.post("/getUser", async (req, res) => {
  const body = req.body;

  const sendError = (error: string) => {
    res.status(400).send({
      error: error,
    });
  };

  if (!body) {
    sendError("No body");
    return;
  }

  const userID = body.userID;
  if (!userID) {
    sendError("No userID");
    return;
  }

  const userObj = await DBGetWithID("user", userID);
  console.log(userID, userObj);
  if (!userObj) {
    res.status(400).send({
      error: "User doesn't exist",
    });
    return;
  }

  try {
    isUserObj(userObj);
  } catch {
    res.status(400).send({
      error: "User is malformed.",
    });
  }

  res.send({
    data: userObj,
  });
});

app.post("/uploadPost", async (req, res) => {
  if (!req.body) {
    res.status(400).send({
      error: "No body",
    });
    return;
  }

  const { post } = req.body;
  if (!post) {
    res.status(400).send({
      error: "No post",
    });
    return;
  }

  try {
    isPostObj(post);
  } catch {
    res.status(400).send({
      error: "Post is invalid",
    });
    return;
  }

  let postID: string;
  try {
    postID = await DBCreate("post", post);
  } catch {
    res.status(400).send({
      error: "Failed to post",
    });
    return;
  }

  res.send({
    postID: postID,
  });
});

app.post("/generateFeed", async (req, res) => {
  console.log('gen feed', req.body);
  let postsAfterMS: number = -1;
  try {
    postsAfterMS = req.body.postsAfterMS;
  } catch {
    // likely doesn't exist, use current date
    postsAfterMS = Date.now();
  }

  if (isNaN(postsAfterMS)) {
    res.status(400).send({
      error: "postsAfterMS is invalid",
    });
    return;
  }

  try {
    res.send({
      posts: await GetFeed(postsAfterMS),
    });
  } catch {
    res.status(400).send({
      error: "failed to generate feed",
    });
  }
});

// special delete endpoint
if (env.TESTING) {
  app.get("/addTestPosts", async (req, res) => {
    if (!req.query || !req.query.count) {
      res.status(400).send({
        error: "Param count not provided"
      });
      return;
    }
    const count = Number(req.query.count);

    if (isNaN(count)) {
      res.status(400).send({
        error: "Param count is not a number"
      });
      return;
    } else if (count < 0) {
      res.status(400).send({
        error: "Param count cannot be less than 0"
      });
      return;
    }

    try {
      const batch: Promise<string>[] = [];
      for (let i = 0; i < count; i++) {
        const post: PostObj = {
          date: Date.now() - i * (10000),
          message: `${Date.now()} | ${i}`,
          userID: "Sum Twat",
          testing: true
        };
        batch.push(DBCreate('post', post));
      }
      await Promise.all(batch);
      res.send({ success: true });
    } catch {
      res.status(400).send({ error: 'Failed to add posts' });
    }
  });

  app.get("/deleteAllTestEntries", async (_, res) => {
    try {
      await DBDeleteAllTestDocuments();

      res.send({
        success: true,
      });
    } catch (e) {
      res.status(400).send({
        error: (e as Error).message,
      });
    }
  });
}

app.listen(env.PORT, () => {
  console.log(`Online http://localhost:${env.PORT}`);
});
