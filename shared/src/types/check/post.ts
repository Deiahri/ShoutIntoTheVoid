import { PostObj } from '../post';

/**
 * Asserts if the param is a PostObj.
 *
 * Throws a descriptive error if the object is not a valid PostObj.
 *
 * @param obj
 */
export function isPostObj(obj: unknown): asserts obj is PostObj {
  if (typeof obj !== 'object' || obj === null) {
    throw new Error('Invalid PostObj: Not an object');
  }

  const { date, message, userID } = obj as PostObj;
  if (typeof date !== 'number' || !Number.isFinite(date)) {
    throw new Error('Invalid PostObj: Invalid or missing date');
  }

  if (typeof message !== 'string' || !message) {
    throw new Error('Invalid PostObj: Invalid or missing message');
  }

  if (typeof userID !== 'string' || !userID) {
    throw new Error('Invalid PostObj: Invalid or missing userID');
  }
}