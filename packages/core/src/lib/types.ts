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
  /**
   * 同步补丁中显式提供的输入字段。省略的字段保留原值。
   * @returns 接受补丁时返回 `true`，即使值没有变化。校验拒绝时返回 `false`，整批输入保持原值。
   */
  patch(inputs: Partial<Inputs>): boolean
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
