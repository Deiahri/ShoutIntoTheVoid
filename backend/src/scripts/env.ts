import dotenv from "dotenv";
import { isValidDBCredentials } from "../types/validation/credentials";
dotenv.config();

const env = {
  PORT: process.env.PORT!,
  DB_CREDENTIALS: (() => {
    const creds = JSON.parse(process.env.DB_CREDENTIALS!);
    isValidDBCredentials(creds);
    return creds;
  })(),
  TESTING: process.env.TESTING == "true" ? true : false,
  POST_PER_FEED_GENERATION_LIMIT: (() => {
    const num = Math.floor(Number(process.env.POST_PER_FEED_GENERATION_LIMIT));
    if (isNaN(num)) {
      throw new Error("POST_PER_FEED_GENERATION_LIMIT should be a number");
    }
    return num;
  })(),
};

for (const [key, val] of Object.entries(env)) {
  if (val == undefined) {
    throw new Error(`Expected ${key} to be defined`);
  }

  if (key == "POST_PER_FEED_GENERATION_LIMIT") {
  }
}

export default env;
