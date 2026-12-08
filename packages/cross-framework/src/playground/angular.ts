import '@angular/compiler'
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  createComponent,
  provideZonelessChangeDetection,
} from '@angular/core'
import { createApplication } from '@angular/platform-browser'
import { Sender, SenderFooter } from '@opentiny/tiny-robot-angular'
import { formatFooterWithCount } from './footer'
import type { MountSenderPreview, SenderListeners, SenderPreviewOptions } from './types'

@Component({
  standalone: true,
  imports: [Sender, SenderFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <tr-sender
      [value]="options.props.value"
      [defaultValue]="options.props.defaultValue"
      [disabled]="options.props.disabled"
      [submitDisabled]="options.props.submitDisabled"
      [primaryAction]="options.props.primaryAction"
      [clearable]="options.props.clearable"
      [label]="options.props.label"
      [placeholder]="options.props.placeholder"
      (valueChange)="listeners.valueChange($event)"
      (submit)="listeners.submit($event)"
      (stop)="listeners.stop()"
    >
      @if (options.slots.header) {
        <ng-template #senderHeader>{{ options.slots.header }}</ng-template>
      }
      @if (options.slots.footer || options.showCharacterCount) {
        <ng-template trSenderFooter let-value="value">
          {{ options.showCharacterCount ? formatFooterWithCount(options.slots.footer, value) : options.slots.footer }}
        </ng-template>
      }
    </tr-sender>
  `,
})
class SenderPreview {
  @Input({ required: true }) options!: SenderPreviewOptions
  @Input({ required: true }) listeners!: SenderListeners

  protected readonly formatFooterWithCount = formatFooterWithCount
}

export const mountPreview: MountSenderPreview = async (host, initialOptions, listeners) => {
  const app = await createApplication({ providers: [provideZonelessChangeDetection()] })
  try {
    const component = createComponent(SenderPreview, {
      environmentInjector: app.injector,
      hostElement: host,
    })
    component.setInput('listeners', listeners)
    component.setInput('options', initialOptions)
    app.attachView(component.hostView)
    component.changeDetectorRef.detectChanges()

    return {
      update: (options) => component.setInput('options', options),
      destroy: () => app.destroy(),
    }
  } catch (error) {
    app.destroy()
    throw error
  }
}
