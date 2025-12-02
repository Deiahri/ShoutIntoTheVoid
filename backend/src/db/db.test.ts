import { expect, it, describe, beforeAll, afterAll } from 'vitest';
import {
  DBCreate,
  DBGet,
  DBGetWithID,
  DBSet,
  DBSetWithID,
  DBDeleteAllTestDocuments,
} from './db';



const DocumentSamples = [
  {
    thing: 'mabob',
    testing: true,
    category: 'alpha',
  },
  {
    thing: 'gadget',
    testing: true,
    category: 'beta',
  },
  {
    thing: 'widget',
    testing: true,
    category: 'alpha',
  },
  {
    thing: 'doodad',
    testing: true,
    category: 'gamma',
  },
  {
    thing: 'contraption',
    testing: true,
    category: 'beta',
  },
];

let DocumentSampleID = '';

beforeAll(async () => {
  // Clean up any existing test data before running tests
  await DBDeleteAllTestDocuments();
});

describe('DBCreate', () => {
  it('Should create an object successfully and return an ID', async () => {
    const sample = DocumentSamples[0];
    DocumentSampleID = await DBCreate('user', sample);
    expect(DocumentSampleID).toBeDefined();
  });

  it('Should create additional objects successfully', async () => {
    for (let i = 1; i < DocumentSamples.length; i++) {
      const sample = DocumentSamples[i];
      const id = await DBCreate('user', sample);
      expect(id).toBeDefined();
    }
  });
});

describe('DBGet', () => {
  it('Should retrieve the created object using a query', async () => {
    const results = await DBGet('user', [['thing', '==', DocumentSamples[0].thing]]);
    expect(results.length).toBe(1);
    expect(results[0]).toMatchObject(DocumentSamples[0]);
  });

  it('Should retrieve all created objects one by one', async () => {
    for (const sample of DocumentSamples) {
      const results = await DBGet('user', [['thing', '==', sample.thing]]);
      expect(results.length).toBe(1);
      expect(results[0]).toMatchObject(sample);
    }
  });

  it('Should retrieve objects using AND query combination', async () => {
    const results = await DBGet('user', [
      ['thing', '==', DocumentSamples[1].thing],
      ['testing', '==', DocumentSamples[1].testing],
    ], 'and');
    expect(results.length).toBe(1);
    expect(results[0]).toMatchObject(DocumentSamples[1]);
  });

  it('Should retrieve objects using AND query combination with multiple fields', async () => {
    const results = await DBGet('user', [
      ['category', '==', 'beta'],
      ['testing', '==', true],
    ], 'and');
    expect(results.length).toBe(2);
    expect(results.find(doc => doc.thing === DocumentSamples[1].thing)).toMatchObject(DocumentSamples[1]);
    expect(results.find(doc => doc.thing === DocumentSamples[4].thing)).toMatchObject(DocumentSamples[4]);
  });

  it('Should retrieve objects using OR query combination', async () => {
    const results = await DBGet('user', [
      ['thing', '==', DocumentSamples[0].thing],
      ['thing', '==', DocumentSamples[2].thing],
    ], 'or');
    expect(results.length).toBe(2);
    expect(results).toEqual(
      expect.arrayContaining([
        expect.objectContaining(DocumentSamples[0]),
        expect.objectContaining(DocumentSamples[2]),
      ])
    );
  });

  it('Should retrieve objects using OR query combination with multiple fields', async () => {
    const results = await DBGet('user', [
      ['category', '==', 'alpha'],
      ['thing', '==', 'doodad'],
    ], 'or');
    expect(results.length).toBe(3);
    expect(results).toEqual(
      expect.arrayContaining([
        expect.objectContaining(DocumentSamples[0]),
        expect.objectContaining(DocumentSamples[2]),
        expect.objectContaining(DocumentSamples[3]),
      ])
    );
  });

  it('Should retrieve a limited number of items', async () => {
    const results = await DBGet('user', [], undefined, undefined, 1);
    expect(results.length).toBe(1);

    const results2 = await DBGet('user', [], undefined, undefined, 3);
    expect(results2.length).toBe(3);
    
  });
});

describe('DBGetWithID', () => {
  it('Should retrieve the created object using its ID', async () => {
    const result = await DBGetWithID('user', DocumentSampleID);
    expect(result).toMatchObject(DocumentSamples[0]);
  });
});

describe('DBSetWithID', () => {
  it('Should override a document using its ID', async () => {
    const overrideData = { thing: 'overridden', testing: false, category: 'overridden-category' };

    // Override the first document using its ID
    await DBSetWithID('user', DocumentSampleID, overrideData);

    const overriddenDoc = await DBGetWithID('user', DocumentSampleID);
    expect(overriddenDoc).toMatchObject(overrideData);

    // Reflect the changes in the DocumentSamples array
    DocumentSamples[0] = overrideData;
  });

  it('Should override all documents individually using their IDs', async () => {
    const allDocs = await DBGet('user');

    for (const doc of allDocs) {
      const overrideData = { thing: `overridden-${doc.id}`, testing: false, category: 'overridden-category' };
      await DBSetWithID('user', doc.id, overrideData);

      const overriddenDoc = await DBGetWithID('user', doc.id);
      expect(overriddenDoc).toMatchObject(overrideData);

      // Reflect the changes in the DocumentSamples array
      const index = DocumentSamples.findIndex((sample) => sample.thing === doc.thing);
      if (index !== -1) {
        DocumentSamples[index] = overrideData;
      }
    }
  });

  it('Should combine fields when updating a document using its ID', async () => {
    const combineData = { extraField: 'combined-value', category: 'combined-category' };

    // Combine fields in the first document using its ID
    await DBSetWithID('user', DocumentSampleID, combineData, true);

    const combinedDoc = await DBGetWithID('user', DocumentSampleID);
    expect(combinedDoc).toMatchObject({ ...DocumentSamples[0], ...combineData });

    // Reflect the changes in the DocumentSamples array
    DocumentSamples[0] = { ...DocumentSamples[0], ...combineData };
  });

  it('Should combine fields for all documents individually using their IDs', async () => {
    const allDocs = await DBGet('user');

    for (const doc of allDocs) {
      const combineData = { combinedField: true };
      await DBSetWithID('user', doc.id, combineData, true);

      const combinedDoc = await DBGetWithID('user', doc.id);
      expect(combinedDoc).toMatchObject({ ...doc, ...combineData });

      // Reflect the changes in the DocumentSamples array
      const index = DocumentSamples.findIndex((sample) => sample.thing === doc.thing);
      if (index !== -1) {
        DocumentSamples[index] = { ...DocumentSamples[index], ...combineData };
      }
    }
  });
});

describe('DBSet', () => {
  it('Should combine fields for all documents', async () => {
    const combineData = { combinedField: 'all-docs' };
    await DBSet('user', combineData, undefined, undefined, true);

    const allDocs = await DBGet('user');
    for (const sample of DocumentSamples) {
      const doc = allDocs.find((doc) => doc.thing === sample.thing);
      expect(doc).toMatchObject({ ...sample, ...combineData });
    }
  });

  it('Should combine fields for a subset of documents', async () => {
    const combineData = { subsetField: 'subset-docs' };
    await DBSet('user', combineData, [['category', '==', 'alpha']], undefined, true);

    const subsetDocs = await DBGet('user', [['category', '==', 'alpha']]);
    for (const sample of DocumentSamples.filter((sample) => sample.category === 'alpha')) {
      const doc = subsetDocs.find((doc) => doc.thing === sample.thing);
      expect(doc).toMatchObject({ ...sample, ...combineData });
    }
  });

  it('Should override fields for all documents', async () => {
    const overrideData = { overriddenField: 'all-override', thing: '', testing: false, category: '' };

    // Update DocumentSamples before overriding data
    for (let i = 0; i < DocumentSamples.length; i++) {
      DocumentSamples[i] = { ...overrideData };
    }

    await DBSet('user', overrideData, undefined, undefined, false);

    const allDocs = await DBGet('user');
    for (const sample of DocumentSamples) {
      const doc = allDocs.find((doc) => doc.thing === sample.thing);
      expect(doc).toMatchObject(overrideData);
    }
  });
});