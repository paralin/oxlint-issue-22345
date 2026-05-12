import type { BackendAPI } from '../packages/sdk/plugin.js'
import type { ResourceRef } from '../packages/sdk/resource/index.js'
import { makeClient, ResourceClient } from '../packages/sdk/resource/index.js'

export function useRelative(ref: ResourceRef): number {
  const client = new ResourceClient(ref)
  const other = makeClient(ref)
  return client.getValue() + other.getValue()
}

export function useApi(api: BackendAPI): number {
  return api.resourceClient.getValue()
}
