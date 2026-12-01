/** Read-only state consumption shared by framework adapters. */
export interface ReadableStore<Snapshot> {
  getSnapshot(): Snapshot
  subscribe(listener: (snapshot: Snapshot) => void): () => void
  subscribe<Selected>(
    selector: (snapshot: Snapshot) => Selected,
    listener: (value: Selected, previousValue: Selected) => void,
  ): () => void
}

export interface Controller<Snapshot, Inputs> extends ReadableStore<Snapshot> {
  updateInputs(patch: Partial<Inputs>): void
  destroy(): void
}

/** Pure state transition and its ordered event results. */
export interface Transition<State, Action, Event> {
  (state: State, action: Action): {
    readonly nextState: State
    readonly events: readonly Event[]
  }
}

/** Value change payload with event-specific context. */
export interface ValueChange<Value, Context extends object> {
  readonly value: Value
  readonly previousValue: Value
  readonly context: Readonly<Context>
}
