import '@angular/compiler'
import { createComponent, outputBinding, provideZonelessChangeDetection } from '@angular/core'
import { createApplication } from '@angular/platform-browser'
import { Sender } from '@opentiny/tiny-robot-angular'
import type { SenderProps } from '@opentiny/tiny-robot-web'
import type { MountSenderPreview } from './types'

export const mountPreview: MountSenderPreview = async (host, initialProps, listeners) => {
  const app = await createApplication({ providers: [provideZonelessChangeDetection()] })
  try {
    const element = host.ownerDocument.createElement('tr-sender')
    host.append(element)
    const component = createComponent(Sender, {
      environmentInjector: app.injector,
      hostElement: element,
      bindings: [
        outputBinding('valueChange', listeners.valueChange),
        outputBinding('submit', listeners.submit),
        outputBinding('stop', listeners.stop),
      ],
    })
    app.attachView(component.hostView)

    function update(props: SenderProps) {
      for (const [name, value] of Object.entries(props)) component.setInput(name, value)
    }

    update(initialProps)
    component.changeDetectorRef.detectChanges()
    return { update, destroy: () => app.destroy() }
  } catch (error) {
    app.destroy()
    throw error
  }
}
