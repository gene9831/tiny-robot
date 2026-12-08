import { Directive } from '@angular/core'
import type { SenderSlotArgs } from '@opentiny/tiny-robot-web'

@Directive({
  selector: 'ng-template[trSenderFooter]',
  standalone: true,
})
export class SenderFooter {
  static ngTemplateContextGuard(_directive: SenderFooter, _context: unknown): _context is SenderSlotArgs['footer'][0] {
    return true
  }
}
