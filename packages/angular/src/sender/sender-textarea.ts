import {
  afterNextRender,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  Input,
  inject,
  type AfterViewInit,
  type OnDestroy,
} from '@angular/core'
import type { SenderBinding } from '@opentiny/tiny-robot-core'
import { connectSenderEditor, type SenderEditorConnection } from '@opentiny/tiny-robot-web'

@Component({
  selector: 'textarea[trSenderTextarea]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-part': 'input',
    rows: '1',
    '[attr.aria-label]': 'label',
    '[placeholder]': 'placeholder',
    '[disabled]': 'disabled',
  },
  template: '',
})
export class SenderTextarea implements AfterViewInit, OnDestroy {
  @Input({ required: true }) controller!: SenderBinding
  @Input({ required: true }) syncInputs!: () => void
  @Input({ required: true }) label!: string
  @Input({ required: true }) placeholder!: string
  @Input({ required: true }) disabled!: boolean

  private readonly element = inject<ElementRef<HTMLTextAreaElement>>(ElementRef)
  private readonly destroyRef = inject(DestroyRef)
  private readonly injector = inject(Injector)
  private readonly changeDetector = inject(ChangeDetectorRef)
  private editor?: SenderEditorConnection
  private unsubscribe?: () => void

  ngAfterViewInit(): void {
    const controller = this.controller
    const editor = connectSenderEditor(this.element.nativeElement, {
      read: controller.getSnapshot,
      input: (text) => this.interact(() => controller.input(text)),
      submit: () => this.interact(controller.submit),
      clear: () => this.interact(controller.clear),
      scheduleSync: (sync) => {
        if (this.destroyRef.destroyed) return
        afterNextRender(sync, { injector: this.injector })
        this.changeDetector.markForCheck()
      },
    })
    this.editor = editor
    this.unsubscribe = controller.subscribe(({ value }) => value, editor.sync)
  }

  clear(): void {
    this.editor?.clear()
  }

  submit(): void {
    this.editor?.submit()
  }

  ngOnDestroy(): void {
    this.unsubscribe?.()
    this.editor?.destroy()
  }

  private interact(action: () => void): void {
    this.syncInputs()
    action()
  }
}
