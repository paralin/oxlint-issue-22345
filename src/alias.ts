import type { BackendAPI } from '@example/sdk'
import type { ResourceRef } from '@example/sdk/resource/index.js'
import { makeClient, ResourceClient } from '@example/sdk/resource/index.js'

export function useAlias(ref: ResourceRef): number {
  const client = new ResourceClient(ref)
  const other = makeClient(ref)
  return client.getValue() + other.getValue()
}

export function useApi(api: BackendAPI): number {
  return api.resourceClient.getValue()
}
