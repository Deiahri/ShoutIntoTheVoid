import dotenv from "dotenv";
import { DBDeleteAllTestDocuments } from "./src/db/db";
import { sleep } from "./src/scripts/tools";
import { beforeAll } from 'vitest';

// setups .env variable access
dotenv.config();

if (process.env.TESTING != "true") {
  throw new Error(
    "Expected testing mode to be true, but process.env.TESTING=" +
      process.env.TESTING
  );
}

beforeAll(async () => {
  try {
    await DBDeleteAllTestDocuments();
  } catch {
    throw new Error('Failed to delete all test documents.')
  }

  await sleep(1000);
});
