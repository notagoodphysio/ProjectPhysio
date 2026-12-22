
import 'fake-indexeddb/auto'

import test from 'node:test'
import assert from 'node:assert/strict'

import {
  LANDMARK_STORAGE_STORES as STORES,
  saveLandmarkStorageEntry,
  commitLandmarkStorageBatch,
  getLandmarkStorageEntry,
  readLandmarkStorageSnapshot,
  closeLandmarkDatabase,
} from '../../../src/features/anatomy-lab/explorer/engine/landmarks/landmarkStorage.js'

const ASSET = {
  id: 'test-skeleton',
  version: 'test-v1',
  units: 'm',
}

function createDraft(id, side = 'right') {
  const structureId = `femur-${side}`

  const identity = [
    'osteology',
    structureId,
    id,
    ASSET.id,
    ASSET.version,
  ]

  const timestamp = new Date().toISOString()

  return {
    schemaVersion: 1,
    key: JSON.stringify(identity),
    system: 'osteology',
    structureId,
    academicId: 'femur',
    landmarkId: id,
    name: id,
    side,
    region: 'lower-limb',
    assetId: ASSET.id,
    assetVersion: ASSET.version,
    units: ASSET.units,
    geometry: {
      assetId: ASSET.id,
      assetVersion: ASSET.version,
      meshId: side === 'right' ? 'femur_r' : 'femur_l',
      coordinateSpace: 'mesh-local',
      units: ASSET.units,
      position: [0.1, 0.2, 0.3],
      normal: [0, 1, 0],
    },
    registeredBy: 'Regression Test',
    notes: 'Test record only',
    status: 'captured',
    createdAt: timestamp,
    updatedAt: timestamp,
  }
}

function createRegistration(draft) {
  return {
    schemaVersion: 1,
    system: draft.system,
    structureId: draft.structureId,
    academicId: draft.academicId,
    landmarkId: draft.landmarkId,
    name: draft.name,
    region: draft.region,
    side: draft.side,
    displayType: 'point',
    geometry: structuredClone(draft.geometry),
    registration: {
      status: 'pending-review',
      method: 'interactive-surface-raycast',
      registeredBy: draft.registeredBy,
      registeredAt: new Date().toISOString(),
      notes: draft.notes,
    },
    references: [],
    related: [],
    attachments: [],
  }
}

function registrationKey(record) {
  return JSON.stringify([
    record.system,
    record.structureId,
    record.landmarkId,
    record.geometry.assetId,
    record.geometry.assetVersion,
    record.geometry.meshId,
  ])
}

function registrationOperation(record) {
  return {
    storeName: STORES.REGISTRATIONS,
    type: 'add',
    key: registrationKey(record),
    value: record,
  }
}

function draftOperation(draft) {
  return {
    storeName: STORES.DRAFTS,
    type: 'put',
    key: draft.key,
    value: draft,
  }
}

function registrationBatch(
  draft,
  record = createRegistration(draft)
) {
  return [
    registrationOperation(record),
    {
      storeName: STORES.DRAFTS,
      type: 'delete',
      key: draft.key,
      expectedDraft: draft,
    },
  ]
}

async function saveDraft(draft) {
  return saveLandmarkStorageEntry(
    STORES.DRAFTS,
    draft.key,
    draft
  )
}

async function readDraft(draft) {
  return getLandmarkStorageEntry(
    STORES.DRAFTS,
    draft.key
  )
}

async function readRegistration(record) {
  return getLandmarkStorageEntry(
    STORES.REGISTRATIONS,
    registrationKey(record)
  )
}

test('NOTAGOODPHYSIO landmark storage regression suite', async t => {
  try {
    await t.test('01 - Save a new draft', async () => {
      const draft = createDraft('save-draft')

      const result = await saveDraft(draft)

      assert.equal(result.success, true)
      assert.deepEqual(
        (await readDraft(draft)).value,
        draft
      )
    })

    await t.test('02 - Update existing draft metadata', async () => {
      const draft = createDraft('metadata-update')

      await saveDraft(draft)

      const updated = {
        ...draft,
        notes: 'Updated metadata',
      }

      await saveDraft(updated)

      assert.deepEqual(
        (await readDraft(draft)).value,
        updated
      )
    })

    await t.test('03 - Reposition an existing draft', async () => {
      const draft = createDraft('reposition')

      await saveDraft(draft)

      const updated = structuredClone(draft)

      updated.geometry.position = [0.4, 0.5, 0.6]

      await saveDraft(updated)

      assert.deepEqual(
        (await readDraft(draft)).value.geometry.position,
        [0.4, 0.5, 0.6]
      )
    })

    await t.test('04 - Register an unchanged saved draft', async () => {
      const draft = createDraft('valid-registration')
      const record = createRegistration(draft)

      await saveDraft(draft)

      const result = await commitLandmarkStorageBatch(
        registrationBatch(draft, record)
      )

      assert.equal(result.success, true)
      assert.equal(await readDraft(draft), null)

      assert.deepEqual(
        (await readRegistration(record)).value,
        record
      )
    })

    await t.test('05 - Reject draft for registered landmark', async () => {
      const draft = createDraft('registered-conflict')
      const record = createRegistration(draft)

      await commitLandmarkStorageBatch([
        registrationOperation(record),
      ])

      await assert.rejects(
        () => saveDraft(draft),
        /already registered/i
      )

      assert.equal(await readDraft(draft), null)
      assert.ok(await readRegistration(record))
    })

    await t.test('06 - Reject conflicting batch draft write', async () => {
      const draft = createDraft('batch-conflict')
      const record = createRegistration(draft)

      await commitLandmarkStorageBatch([
        registrationOperation(record),
      ])

      await assert.rejects(
        () => commitLandmarkStorageBatch([
          draftOperation(draft),
        ]),
        /already registered/i
      )

      assert.equal(await readDraft(draft), null)
    })

    await t.test('07 - Reject simultaneous draft and registration', async () => {
      const draft = createDraft('simultaneous-conflict')
      const record = createRegistration(draft)

      await assert.rejects(
        () => commitLandmarkStorageBatch([
          draftOperation(draft),
          registrationOperation(record),
        ]),
        /same anatomical identity/i
      )

      assert.equal(await readDraft(draft), null)
      assert.equal(await readRegistration(record), null)
    })

    await t.test('08 - Reject registration of missing draft', async () => {
      const draft = createDraft('missing-draft')
      const record = createRegistration(draft)

      await assert.rejects(
        () => commitLandmarkStorageBatch(
          registrationBatch(draft, record)
        ),
        /no longer exists/i
      )

      assert.equal(await readRegistration(record), null)
    })

    await t.test('09 - Reject stale draft metadata', async () => {
      const draft = createDraft('stale-metadata')

      await saveDraft(draft)

      const updated = {
        ...draft,
        notes: 'Newer saved metadata',
      }

      await saveDraft(updated)

      await assert.rejects(
        () => commitLandmarkStorageBatch(
          registrationBatch(draft)
        ),
        /saved draft has changed/i
      )

      assert.deepEqual(
        (await readDraft(draft)).value,
        updated
      )
    })

    await t.test('10 - Reject stale draft coordinates', async () => {
      const draft = createDraft('stale-coordinates')

      await saveDraft(draft)

      const updated = structuredClone(draft)

      updated.geometry.position = [0.7, 0.8, 0.9]

      await saveDraft(updated)

      await assert.rejects(
        () => commitLandmarkStorageBatch(
          registrationBatch(draft)
        ),
        /saved draft has changed/i
      )

      assert.deepEqual(
        (await readDraft(draft)).value,
        updated
      )
    })

    await t.test('11 - Reject mismatched registration coordinates', async () => {
      const draft = createDraft('coordinate-mismatch')
      const record = createRegistration(draft)

      await saveDraft(draft)

      record.geometry.position = [1, 2, 3]

      await assert.rejects(
        () => commitLandmarkStorageBatch(
          registrationBatch(draft, record)
        ),
        /does not match/i
      )

      assert.ok(await readDraft(draft))
      assert.equal(await readRegistration(record), null)
    })

    await t.test('12 - Reject mismatched registration metadata', async () => {
      const draft = createDraft('metadata-mismatch')
      const record = createRegistration(draft)

      await saveDraft(draft)

      record.registration.registeredBy = 'Different Author'

      await assert.rejects(
        () => commitLandmarkStorageBatch(
          registrationBatch(draft, record)
        ),
        /does not match/i
      )

      assert.ok(await readDraft(draft))
      assert.equal(await readRegistration(record), null)
    })

    await t.test('13 - Reject direct registration conflicting with draft', async () => {
      const draft = createDraft('direct-conflict')
      const record = createRegistration(draft)

      await saveDraft(draft)

      await assert.rejects(
        () => commitLandmarkStorageBatch([
          registrationOperation(record),
        ]),
        /saved draft exists/i
      )

      assert.ok(await readDraft(draft))
      assert.equal(await readRegistration(record), null)
    })

    await t.test('14 - Reject registration without expected draft snapshot', async () => {
      const draft = createDraft('missing-snapshot')
      const record = createRegistration(draft)

      await saveDraft(draft)

      await assert.rejects(
        () => commitLandmarkStorageBatch([
          registrationOperation(record),
          {
            storeName: STORES.DRAFTS,
            type: 'delete',
            key: draft.key,
          },
        ]),
        /expected draft snapshot/i
      )

      assert.ok(await readDraft(draft))
    })

    await t.test('15 - Reject duplicate draft deletion', async () => {
      const draft = createDraft('duplicate-deletion')
      const record = createRegistration(draft)

      await saveDraft(draft)

      const operations = registrationBatch(draft, record)

      operations.push({
        ...operations[1],
      })

      await assert.rejects(
        () => commitLandmarkStorageBatch(operations),
        /duplicate draft deletion/i
      )

      assert.ok(await readDraft(draft))
      assert.equal(await readRegistration(record), null)
    })

    await t.test('16 - Roll back entire batch containing stale draft', async () => {
      const first = createDraft('rollback-first')
      const second = createDraft('rollback-second')

      const firstRecord = createRegistration(first)
      const secondRecord = createRegistration(second)

      await saveDraft(first)
      await saveDraft(second)

      await saveDraft({
        ...second,
        notes: 'Changed before registration',
      })

      const before = await readLandmarkStorageSnapshot()

      await assert.rejects(
        () => commitLandmarkStorageBatch([
          ...registrationBatch(first, firstRecord),
          ...registrationBatch(second, secondRecord),
        ]),
        /saved draft has changed/i
      )

      const after = await readLandmarkStorageSnapshot()

      assert.deepEqual(after, before)
      assert.ok(await readDraft(first))
      assert.ok(await readDraft(second))
      assert.equal(await readRegistration(firstRecord), null)
      assert.equal(await readRegistration(secondRecord), null)
    })

    await t.test('17 - Register opposite sides independently', async () => {
      const right = createDraft('bilateral-landmark', 'right')
      const left = createDraft('bilateral-landmark', 'left')

      const rightRecord = createRegistration(right)
      const leftRecord = createRegistration(left)

      await saveDraft(right)
      await saveDraft(left)

      const result = await commitLandmarkStorageBatch([
        ...registrationBatch(right, rightRecord),
        ...registrationBatch(left, leftRecord),
      ])

      assert.equal(result.success, true)
      assert.ok(await readRegistration(rightRecord))
      assert.ok(await readRegistration(leftRecord))
      assert.equal(await readDraft(right), null)
      assert.equal(await readDraft(left), null)
    })

    await t.test('18 - Reject duplicate anatomical registration', async () => {
      const draft = createDraft('duplicate-registration')
      const record = createRegistration(draft)

      await commitLandmarkStorageBatch([
        registrationOperation(record),
      ])

      const duplicate = structuredClone(record)

      duplicate.geometry.meshId = 'different-mesh'

      await assert.rejects(
        () => commitLandmarkStorageBatch([
          registrationOperation(duplicate),
        ])
      )

      assert.deepEqual(
        (await readRegistration(record)).value,
        record
      )
    })

    await t.test('19 - Reject registration overwrite', async () => {
      const draft = createDraft('overwrite-protection')
      const record = createRegistration(draft)

      await commitLandmarkStorageBatch([
        registrationOperation(record),
      ])

      await assert.rejects(
        () => saveLandmarkStorageEntry(
          STORES.REGISTRATIONS,
          registrationKey(record),
          record
        ),
        /insert-only/i
      )
    })

    await t.test('20 - Reject invalid anatomical draft key', async () => {
      const draft = createDraft('invalid-key')

      await assert.rejects(
        () => saveLandmarkStorageEntry(
          STORES.DRAFTS,
          'incorrect-key',
          draft
        ),
        /does not match anatomical identity/i
      )
    })

    await t.test('21 - Roll back batch on database uniqueness violation', async () => {
      const draft = createDraft('constraint-rollback')
      const record = createRegistration(draft)

      await commitLandmarkStorageBatch([
        registrationOperation(record),
      ])

      const unrelated = createDraft('unrelated-rollback')
      const before = await readLandmarkStorageSnapshot()

      await assert.rejects(
        () => commitLandmarkStorageBatch([
          draftOperation(unrelated),
          registrationOperation(record),
        ])
      )

      assert.deepEqual(
        await readLandmarkStorageSnapshot(),
        before
      )

      assert.equal(await readDraft(unrelated), null)
    })

    await t.test('22 - Concurrent draft and registration writes remain consistent', async () => {
      const draft = createDraft('concurrent-conflict')
      const record = createRegistration(draft)

      const results = await Promise.allSettled([
        saveDraft(draft),
        commitLandmarkStorageBatch([
          registrationOperation(record),
        ]),
      ])

      assert.equal(
        results.filter(
          result => result.status === 'fulfilled'
        ).length,
        1
      )

      const savedDraft = await readDraft(draft)
      const savedRegistration = await readRegistration(record)

      assert.equal(
        Number(Boolean(savedDraft)) +
        Number(Boolean(savedRegistration)),
        1
      )
    })

    await t.test('23 - Database reopening preserves stored records', async () => {
      const before = await readLandmarkStorageSnapshot()

      await closeLandmarkDatabase()

      const after = await readLandmarkStorageSnapshot()

      assert.deepEqual(after, before)
    })

    await t.test('24 - Final database has no conflicting anatomical identities', async () => {
      const snapshot = await readLandmarkStorageSnapshot()

      const identities = new Set(
        snapshot.registrations.map(entry => {
          const record = entry.value

          return JSON.stringify([
            record.system,
            record.structureId,
            record.landmarkId,
            record.geometry.assetId,
            record.geometry.assetVersion,
          ])
        })
      )

      assert.equal(
        identities.size,
        snapshot.registrations.length
      )

      for (const entry of snapshot.drafts) {
        assert.equal(
          identities.has(entry.key),
          false,
          `Conflicting draft detected: ${entry.key}`
        )
      }
    })
  } finally {
    await closeLandmarkDatabase()
  }
})
