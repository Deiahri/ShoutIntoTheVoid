import { UserMetricObj } from '../userMetric';

/**
 * Asserts if the param is a UserMetricObj.
 *
 * Throws a descriptive error if the object is not a valid UserMetricObj.
 *
 * @param obj
 */
export function isUserMetricObj(obj: unknown): asserts obj is UserMetricObj {
  if (typeof obj !== 'object' || obj === null) {
    throw new Error('Invalid UserMetricObj: Not an object');
  }

  const { user, post } = obj as UserMetricObj;

  if (user) {
    const { updatesThisSecond, requestsThisSecond } = user;
    if (
      typeof updatesThisSecond !== 'number' ||
      !Number.isFinite(updatesThisSecond)
    ) {
      throw new Error(
        'Invalid UserMetricObj: Invalid updatesThisSecond in user'
      );
    }
    if (
      typeof requestsThisSecond !== 'number' ||
      !Number.isFinite(requestsThisSecond)
    ) {
      throw new Error(
        'Invalid UserMetricObj: Invalid requestsThisSecond in user'
      );
    }
  }

  if (post) {
    const { createdThisSecond, requestsThisSecond } = post;
    if (
      typeof createdThisSecond !== 'number' ||
      !Number.isFinite(createdThisSecond)
    ) {
      throw new Error(
        'Invalid UserMetricObj: Invalid createdThisSecond in post'
      );
    }
    if (
      typeof requestsThisSecond !== 'number' ||
      !Number.isFinite(requestsThisSecond)
    ) {
      throw new Error(
        'Invalid UserMetricObj: Invalid requestsThisSecond in post'
      );
    }
  }
}