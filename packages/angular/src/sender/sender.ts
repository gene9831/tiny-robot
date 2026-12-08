import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
  computed,
  contentChild,
  inject,
  type OnChanges,
  type OnDestroy,
  type OnInit,
  type Signal,
} from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSenderBinding, type SenderBinding, type SenderSnapshot } from '@opentiny/tiny-robot-core'
import type { SenderEvents, SenderProps, SenderSlotArgs } from '@opentiny/tiny-robot-web'
import { signalFromStore } from '../signal-from-store'
import { SenderFooter } from './sender-footer'
import { SenderTextarea } from './sender-textarea'

@Component({
  selector: 'tr-sender',
  standalone: true,
  imports: [NgTemplateOutlet, SenderTextarea],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="tr-sender" data-layout="auto">
      @if (header(); as template) {
        <div data-part="header"><ng-container [ngTemplateOutlet]="template" /></div>
      }
      <textarea
        trSenderTextarea
        #textarea
        [controller]="controller"
        [syncInputs]="syncInputs"
        [label]="label ?? '消息'"
        [placeholder]="placeholder ?? ''"
        [disabled]="snapshot().disabled"
      ></textarea>
      <div data-part="actions">
        @if (clearable && snapshot().canClear) {
          <button type="button" (click)="textarea.clear()">清空</button>
        }
        @if (primaryAction === 'stop') {
          <button type="button" data-part="stop" [disabled]="snapshot().disabled" (click)="stopIntent()">停止</button>
        } @else {
          <button type="button" data-part="submit" [disabled]="!snapshot().canSubmit" (click)="textarea.submit()">
            发送
          </button>
        }
      </div>
      @if (footer(); as template) {
        <div data-part="footer">
          <ng-container [ngTemplateOutlet]="template" [ngTemplateOutletContext]="footerContext()" />
        </div>
      }
    </div>
  `,
})
export class Sender implements OnInit, OnChanges, OnDestroy {
  @Input() value: SenderProps['value']
  @Input() defaultValue: SenderProps['defaultValue']
  @Input() disabled: SenderProps['disabled']
  @Input() submitDisabled: SenderProps['submitDisabled']
  @Input() primaryAction: SenderProps['primaryAction']
  @Input() clearable: SenderProps['clearable']
  @Input() label: SenderProps['label']
  @Input() placeholder: SenderProps['placeholder']

  @Output() readonly valueChange = new EventEmitter<SenderEvents['valueChange'][0]>()
  @Output() readonly submit = new EventEmitter<SenderEvents['submit'][0]>()
  @Output() readonly stop = new EventEmitter<void>()

  protected readonly header = contentChild('senderHeader', { read: TemplateRef, descendants: false })
  protected readonly footer = contentChild(SenderFooter, { read: TemplateRef, descendants: false })

  private readonly destroyRef = inject(DestroyRef)
  protected controller!: SenderBinding
  protected snapshot!: Signal<SenderSnapshot>
  protected readonly footerContext = computed<SenderSlotArgs['footer'][0]>(() => ({
    value: this.snapshot().value,
  }))
  protected readonly syncInputs = () => {
    this.controller?.patch(this.inputs())
  }

  ngOnInit(): void {
    this.controller = createSenderBinding({
      ...this.inputs(),
      defaultValue: this.defaultValue,
      onValueChange: (change) => this.valueChange.emit(change),
      onSubmit: (submission) => this.submit.emit(submission),
    })
    this.snapshot = signalFromStore(this.controller, this.destroyRef)
  }

  ngOnChanges(): void {
    this.syncInputs()
  }

  protected stopIntent(): void {
    if (!this.snapshot().disabled) this.stop.emit()
  }

  ngOnDestroy(): void {
    this.controller?.destroy()
  }

  private inputs() {
    return {
      value: this.value,
      disabled: this.disabled,
      submitDisabled: this.submitDisabled,
    }
  }
}
