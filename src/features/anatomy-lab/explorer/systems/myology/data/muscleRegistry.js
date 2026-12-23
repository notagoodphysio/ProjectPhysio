import catalog from './myologyGeometryCatalog.json' with { type: 'json' }

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(deepFreeze)
    Object.freeze(value)
  }
  return value
}

export const MYOLOGY_REGIONS = deepFreeze([
  'head', 'neck', 'back', 'thorax', 'abdomen', 'pelvis', 'upper-limb', 'lower-limb', 'unassigned'
])
export const MYOLOGY_MESHES = deepFreeze(catalog.records)
export const MYOLOGY_ATTACHMENT_SOURCE_NAMES = deepFreeze(catalog.attachmentNames)
const byId = new Map(MYOLOGY_MESHES.map(record => [record.id, record]))
const byMesh = new Map(MYOLOGY_MESHES.map(record => [record.meshName, record]))

export const getMuscleMeshById = id => byId.get(id) ?? null
export const getMuscleMeshByName = name => byMesh.get(name) ?? null
export function searchMuscleMeshes(query = '', { region, side } = {}) {
  const q = String(query).trim().toLowerCase()
  return MYOLOGY_MESHES.filter(r =>
    (!region || r.region === region) && (!side || r.side === side) &&
    (!q || [r.label, r.meshName, ...r.sourceCollections].some(v => v.toLowerCase().includes(q)))
  )
}
export const getMuscleMeshReviewQueue = () => MYOLOGY_MESHES.filter(r => r.reviewFlags.length > 0)
export const getMuscleMeshRegionCounts = () =>
  Object.fromEntries(MYOLOGY_REGIONS.map(region => [region, searchMuscleMeshes('', { region }).length]))
