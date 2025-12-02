import { describe, expect, it } from 'vitest';
import { isUserMetricObj } from './userMetric';
import { UserMetricObj } from '../userMetric';

// Valid UserMetricObj for positive test cases
const validUserMetric: UserMetricObj = {
  user: {
    updatesThisSecond: 5,
    requestsThisSecond: 10,
  },
  post: {
    createdThisSecond: 3,
    requestsThisSecond: 7,
  },
};

describe('isUserMetricObj', () => {
  it('should not throw for a valid UserMetricObj', () => {
    expect(() => isUserMetricObj(validUserMetric)).not.toThrow();
  });

  it('should not throw for a UserMetricObj with only user property', () => {
    const partialUserMetric: UserMetricObj = {
      user: {
        updatesThisSecond: 5,
        requestsThisSecond: 10,
      },
    };
    expect(() => isUserMetricObj(partialUserMetric)).not.toThrow();
  });

  it('should not throw for a UserMetricObj with only post property', () => {
    const partialUserMetric: UserMetricObj = {
      post: {
        createdThisSecond: 3,
        requestsThisSecond: 7,
      },
    };
    expect(() => isUserMetricObj(partialUserMetric)).not.toThrow();
  });

  it('should throw for an object with invalid user property', () => {
    const invalidUserMetric: Partial<UserMetricObj> = {
      user: {
        updatesThisSecond: 'not-a-number' as any,
        requestsThisSecond: 10,
      },
    };
    expect(() => isUserMetricObj(invalidUserMetric)).toThrow();
  });

  it('should throw for an object with invalid post property', () => {
    const invalidUserMetric: Partial<UserMetricObj> = {
      post: {
        createdThisSecond: 3,
        requestsThisSecond: 'not-a-number' as any,
      },
    };
    expect(() => isUserMetricObj(invalidUserMetric)).toThrow();
  });

  it('should throw for null', () => {
    expect(() => isUserMetricObj(null)).toThrow();
  });

  it('should throw for non-object types', () => {
    expect(() => isUserMetricObj('string')).toThrow();
    expect(() => isUserMetricObj(12345)).toThrow();
    expect(() => isUserMetricObj(true)).toThrow();
    expect(() => isUserMetricObj(undefined)).toThrow();
  });
});