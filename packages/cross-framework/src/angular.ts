import '@angular/compiler'
import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection } from '@angular/core'
import { createApplication } from '@angular/platform-browser'
import { Sender, SenderFooter, signalFromStore } from '@opentiny/tiny-robot-angular'
import { createScenario } from './scenario.js'
import { getDemoMount } from './shadow-mount.js'
import pageStyles from '/src/page.css?inline'

const scenario = createScenario()
window.fixture = scenario

@Component({
  selector: 'tr-borrowed',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div data-demo="borrowed">{{ snapshot().value }}</div>`,
})
class Borrowed {
  protected readonly snapshot = signalFromStore(scenario.borrowed)
}

@Component({
  selector: '#app',
  standalone: true,
  imports: [Sender, SenderFooter, Borrowed],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <h1>Angular 纯文本组件</h1>
      @if (state().active) {
        <tr-sender
          [value]="state().value"
          [defaultValue]="state().defaultValue"
          [disabled]="state().disabled"
          [submitDisabled]="state().submitDisabled"
          [primaryAction]="state().primaryAction"
          [clearable]="state().clearable"
          (valueChange)="scenario.edit($event)"
          (submit)="scenario.submit($event)"
          (stop)="scenario.stop()"
        >
          @if (state().header) {
            <ng-template #senderHeader>{{ state().header }}</ng-template>
          }
          @if (state().footer) {
            <ng-template trSenderFooter>{{ state().footer }}</ng-template>
          }
        </tr-sender>
        @if (state().currentSubmission) {
          <pre data-demo="submission">{{ state().currentSubmission }}</pre>
        }
        @if (state().queue.length) {
          <p role="status">已排队 {{ state().queue.length }} 条</p>
          @if (state().primaryAction === 'submit') {
            <button type="button" (click)="scenario.resumeQueue()">继续队列</button>
          }
        }
        @if (scenario.testing) {
          <tr-sender label="第二条消息" defaultValue="独立文本" />
          <tr-borrowed />
        }
      }
    </main>
  `,
})
class App {
  protected readonly scenario = scenario
  protected readonly state = signalFromStore(scenario)
}

const mount = getDemoMount(pageStyles)
void createApplication({ providers: [provideZonelessChangeDetection()] }).then((app) => {
  app.bootstrap(App, mount)
})
