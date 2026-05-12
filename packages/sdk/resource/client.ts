export interface Client {
  request(path: string): Promise<unknown>
}

export type ReleasedResourceClient = Client & { readonly released: true }

export interface ResourceRef {
  readonly value: number
  readonly client: Client | ReleasedResourceClient
  release(): void
}

export class ResourceClient {
  constructor(public readonly ref: ResourceRef) {}

  getValue(): number {
    return this.ref.value
  }
}

export function makeClient(ref: ResourceRef): ResourceClient {
  return new ResourceClient(ref)
}
