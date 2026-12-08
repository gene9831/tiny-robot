import { Component } from '@angular/core'
import { Sender } from '@opentiny/tiny-robot-angular'
import type { SenderEvents, SenderProps } from '@opentiny/tiny-robot-web'

@Component({
  selector: 'tr-component-contracts',
  imports: [Sender],
  template: `
    <tr-sender />
    <tr-sender
      [value]="sender.value"
      [defaultValue]="sender.defaultValue"
      [disabled]="sender.disabled"
      [submitDisabled]="sender.submitDisabled"
      [primaryAction]="sender.primaryAction"
      [clearable]="sender.clearable"
      [label]="sender.label"
      [placeholder]="sender.placeholder"
      (valueChange)="listeners.valueChange($event)"
      (submit)="listeners.submit($event)"
      (stop)="stop($event)"
    />
  `,
})
export class ComponentContracts {
  protected readonly sender: SenderProps = {}
  protected readonly listeners: { [Event in keyof SenderEvents]: (...args: SenderEvents[Event]) => void } = {
    valueChange: () => {},
    submit: () => {},
    stop: () => {},
  }

  protected stop(_event: void): void {
    this.listeners.stop()
  }
}
