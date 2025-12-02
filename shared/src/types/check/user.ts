import { UserObj } from "../user";

/**
 * Checks if the param is a UserObj.
 * 
 * Note: does not check if properties are valid, only that it is the right type.
 * 
 * @param obj 
 * @returns true if obj is a UserObj, false otherwise
 */
export function isUserObj(obj: unknown): asserts obj is UserObj {
  if (typeof obj !== 'object' || obj === null) {
    throw new Error('Object is not a valid UserObj: not an object or is null');
  }

  const { username, OAuthSubID } = obj as UserObj;
  if (typeof username !== 'string' || !username) {
    throw new Error('UserObj is missing a valid "username" property');
  }

  if (typeof OAuthSubID !== 'string' || !OAuthSubID) {
    throw new Error('UserObj is missing a valid "OAuthSubID" property');
  }
}
