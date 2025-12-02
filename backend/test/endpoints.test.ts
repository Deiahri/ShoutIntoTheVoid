import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { app } from '../src/index';
import { DBCreateWithID } from '../src/db/db';
import { PostObj } from '@shared/types/post';
import { isPostObj } from '@shared/types/check/post';
import { isUserObj } from '@shared/types/check/user';
import { UserObj } from '@shared/types/user';

describe('API Endpoints', () => {
  describe('GET /', () => {
    it('should return online status', async () => {
      const response = await request(app).get('/');
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ online: true });
    });
  });

  describe('POST /getUser', () => {
    it('should return user data for a valid userID', async () => {
      const validUserID = 'validUserID';

      // Create a valid user in the database
      const validUser: UserObj = {
        username: 'testuser',
        OAuthSubID: '12345',
        testing: true
      };
      await DBCreateWithID('user', validUser, validUserID);

      const response = await request(app)
        .post('/getUser')
        .send({ userID: validUserID });
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('data');
      expect(() => isUserObj(response.body.data)).not.toThrow();
    });

    it('should return error for missing body', async () => {
      const response = await request(app).post('/getUser');
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'No body' });
    });

    it('should return error for missing userID', async () => {
      const response = await request(app).post('/getUser').send({});
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'No userID' });
    });

    it('should return error for non-existent user', async () => {
      const invalidUserID = 'nonExistentUserID';
      const response = await request(app)
        .post('/getUser')
        .send({ userID: invalidUserID });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: "User doesn't exist" });
    });

    it('should return error for malformed user object', async () => {
      const malformedUserID = 'malformedUserID';

      // Create a malformed user in the database
      const malformedUser = {
        username: 12345, // Invalid username type
        OAuthSubID: 'validOAuthSubID',
        testing: true
      };
      await DBCreateWithID('user', malformedUser, malformedUserID);

      // Use isUserObj to assert the malformed-ness
      expect(() => isUserObj(malformedUser)).toThrow();

      const response = await request(app)
        .post('/getUser')
        .send({ userID: malformedUserID });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'User is malformed.' });
    });
  });

  describe('GET /deleteAllTestEntries', () => {
    it('should delete all test entries if TESTING is enabled', async () => {
      try {
        const response = await request(app).get('/deleteAllTestEntries');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ success: true });
      } catch (error) {
        const response = await request(app).get('/deleteAllTestEntries');
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty('error');
      }
    });
  });

  describe('POST /uploadPost', () => {
    it('should return error for missing body', async () => {
      const response = await request(app).post('/uploadPost');
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'No body' });
    });

    it('should return error for missing post', async () => {
      const response = await request(app).post('/uploadPost').send({});
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'No post' });
    });

    it('should return error for invalid post', async () => {
      const invalidPost = {
        date: 'not-a-date', // Invalid date type
        message: 12345, // Invalid message type
        userID: true, // Invalid userID type
        testing: true, // Attach testing flag
      };

      const response = await request(app)
        .post('/uploadPost')
        .send({ post: invalidPost });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Post is invalid' });
    });

    it('should upload a valid post with testing flag and return its ID', async () => {
      const validPost: PostObj = {
        date: Date.now(),
        message: 'This is a valid post.',
        userID: 'validUserID',
        testing: true, // Attach testing flag
      };

      // Use isPostObj to validate the post
      expect(() => isPostObj(validPost)).not.toThrow();

      const response = await request(app)
        .post('/uploadPost')
        .send({ post: validPost });
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('postID');
    });
  });
});