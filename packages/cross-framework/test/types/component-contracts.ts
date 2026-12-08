import type { EventEmitter } from '@angular/core'
import type { Sender as AngularSender } from '@opentiny/tiny-robot-angular'
import type { Sender as ReactSender } from '@opentiny/tiny-robot-react'
import type { Sender as VueSender } from '@opentiny/tiny-robot-vue'
import type { SenderEvents, SenderProps, SenderSlotArgs } from '@opentiny/tiny-robot-web'
import type { ComponentProps, ReactNode } from 'react'
import type { PublicProps } from 'vue'

type Equal<Actual, Expected> =
  (<T>() => T extends Actual ? 1 : 2) extends <T>() => T extends Expected ? 1 : 2 ? true : false
type Expect<Match extends true> = Match
type EmptyProps = Record<never, never>
type Writable<T> = { -readonly [Key in keyof T]: T[Key] }

type ReactSenderProps = ComponentProps<typeof ReactSender>
type VueSenderProps = Omit<InstanceType<typeof VueSender>['$props'], keyof PublicProps>
type VueSenderSlots = InstanceType<typeof VueSender>['$slots']
type SenderSlotName = keyof SenderSlotArgs
type ReactSenderSlots = {
  header?: ReactNode
  footer?: ReactNode | ((...args: SenderSlotArgs['footer']) => ReactNode)
}
type VueSlotArguments = { [Slot in SenderSlotName]: Parameters<NonNullable<VueSenderSlots[Slot]>> }

type SenderListener = `on${Capitalize<keyof SenderEvents>}`
type SenderEventArguments<Props extends Partial<Record<SenderListener, unknown>>> = {
  [Event in keyof SenderEvents]: NonNullable<Props[`on${Capitalize<Event>}`]> extends (
    ...args: infer Arguments
  ) => unknown
    ? Arguments
    : never
}

type AngularInputs<Props> = { [Key in keyof Required<Props>]: Props[Key] }
type AngularSenderOutputs = {
  readonly [Event in keyof SenderEvents]: EventEmitter<SenderEvents[Event] extends [infer Payload] ? Payload : void>
}

export type PublicComponentContracts = [
  Expect<Equal<Writable<Omit<ReactSenderProps, SenderListener | SenderSlotName>>, SenderProps>>,
  Expect<Equal<Writable<Omit<VueSenderProps, SenderListener>>, SenderProps>>,
  Expect<Equal<SenderEventArguments<ReactSenderProps>, SenderEvents>>,
  Expect<Equal<SenderEventArguments<VueSenderProps>, SenderEvents>>,
  Expect<EmptyProps extends ReactSenderProps ? true : false>,
  Expect<EmptyProps extends VueSenderProps ? true : false>,
  Expect<Equal<Pick<AngularSender, keyof SenderProps>, AngularInputs<SenderProps>>>,
  Expect<Equal<Pick<AngularSender, keyof SenderEvents>, AngularSenderOutputs>>,
  Expect<Equal<Pick<ReactSenderProps, SenderSlotName>, ReactSenderSlots>>,
  Expect<Equal<VueSlotArguments, SenderSlotArgs>>,
  Expect<Equal<SenderSlotArgs['footer'], [context: { readonly value: string }]>>,
]
