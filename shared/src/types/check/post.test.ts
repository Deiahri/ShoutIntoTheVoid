import { describe, expect, it } from 'vitest';
import { isPostObj } from './post';
import { PostObj } from '../post';

// Valid PostObj for positive test cases
const validPost: PostObj = {
  date: Date.now(),
  message: 'This is a test message.',
  userID: 'user123',
};

describe('isPostObj', () => {
  it('should not throw for a valid PostObj', () => {
    expect(() => isPostObj(validPost)).not.toThrow();
  });

  it('should throw for an object with missing date', () => {
    const invalidPost: Partial<PostObj> = {
      message: 'This is a test message.',
      userID: 'user123',
    };
    expect(() => isPostObj(invalidPost)).toThrow();
  });

  it('should throw for an object with missing message', () => {
    const invalidPost: Partial<PostObj> = {
      date: Date.now(),
      userID: 'user123',
    };
    expect(() => isPostObj(invalidPost)).toThrow();
  });

  it('should throw for an object with missing userID', () => {
    const invalidPost: Partial<PostObj> = {
      date: Date.now(),
      message: 'This is a test message.',
    };
    expect(() => isPostObj(invalidPost)).toThrow();
  });

  it('should throw for an object with incorrect date type', () => {
    const invalidPost: Partial<PostObj> = {
      date: 'not-a-date' as any,
      message: 'This is a test message.',
      userID: 'user123',
    };
    expect(() => isPostObj(invalidPost)).toThrow();
  });

  it('should throw for an object with incorrect message type', () => {
    const invalidPost: Partial<PostObj> = {
      date: Date.now(),
      message: 12345 as any,
      userID: 'user123',
    };
    expect(() => isPostObj(invalidPost)).toThrow();
  });

  it('should throw for an object with incorrect userID type', () => {
    const invalidPost: Partial<PostObj> = {
      date: Date.now(),
      message: 'This is a test message.',
      userID: 12345 as any,
    };
    expect(() => isPostObj(invalidPost)).toThrow();
  });

  it('should throw for null', () => {
    expect(() => isPostObj(null)).toThrow();
  });

  it('should throw for non-object types', () => {
    expect(() => isPostObj('string')).toThrow();
    expect(() => isPostObj(12345)).toThrow();
    expect(() => isPostObj(true)).toThrow();
    expect(() => isPostObj(undefined)).toThrow();
  });
});