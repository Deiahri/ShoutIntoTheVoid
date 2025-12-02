import { describe, expect, it } from 'vitest';
import { isUserObj } from './user';
import { UserObj } from '../user';

// Valid UserObj for positive test cases
const validUserObj: UserObj = {
  username: 'testuser',
  OAuthSubID: '12345',
};

describe('isUserObj', () => {
  it('should not throw for a valid UserObj', () => {
    expect(() => isUserObj(validUserObj)).not.toThrow();
  });

  it('should throw for an object with missing username', () => {
    const invalidUserObj: Partial<UserObj> = {
      OAuthSubID: '12345',
    };
    expect(() => isUserObj(invalidUserObj)).toThrow();
  });

  it('should throw for an object with missing OAuthSubID', () => {
    const invalidUserObj: Partial<UserObj> = {
      username: 'testuser',
    };
    expect(() => isUserObj(invalidUserObj)).toThrow();
  });

  it('should throw for an object with incorrect username type', () => {
    const invalidUserObj: Partial<UserObj> = {
      username: 12345 as any,
      OAuthSubID: '12345',
    };
    expect(() => isUserObj(invalidUserObj)).toThrow();
  });

  it('should throw for an object with incorrect OAuthSubID type', () => {
    const invalidUserObj: Partial<UserObj> = {
      username: 'testuser',
      OAuthSubID: 12345 as any,
    };
    expect(() => isUserObj(invalidUserObj)).toThrow();
  });

  it('should throw for null', () => {
    expect(() => isUserObj(null)).toThrow();
  });

  it('should throw for non-object types', () => {
    expect(() => isUserObj('string')).toThrow();
    expect(() => isUserObj(12345)).toThrow();
    expect(() => isUserObj(true)).toThrow();
    expect(() => isUserObj(undefined)).toThrow();
  });
});
