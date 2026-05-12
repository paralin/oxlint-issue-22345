import type { ResourceClient } from './resource/client.js'

export interface Client {
  request(path: string): Promise<unknown>
}

export interface BackendAPI {
  readonly client: Client
  readonly resourceClient: ResourceClient
}
