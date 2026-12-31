import { Component, signal } from "@angular/core"
import {
  WabiCommand, WabiCommandDialog, WabiCommandEmpty, WabiCommandGroup, WabiCommandInput,
  WabiCommandItem, WabiCommandList, WabiCommandTrigger,
} from "@wabikit/angular"

@Component({
  selector: "command-example",
  imports: [
    WabiCommand, WabiCommandDialog, WabiCommandEmpty, WabiCommandGroup, WabiCommandInput,
    WabiCommandItem, WabiCommandList, WabiCommandTrigger,
  ],
  template: `
    <div wabiCommand>
      <button wabiCommandTrigger>Search commands</button>
      <div wabiCommandDialog (selected)="last.set($event)">
        <input wabiCommandInput />
        <div wabiCommandEmpty>No results.</div>
        <div wabiCommandList>
          <div wabiCommandGroup heading="File">
            <div wabiCommandItem value="new" shortcut="⌘N">New file</div>
            <div wabiCommandItem value="open" shortcut="⌘O">Open file</div>
          </div>
          <div wabiCommandGroup heading="App">
            <div wabiCommandItem value="settings">Settings</div>
          </div>
        </div>
      </div>
    </div>
    <p class="mt-4 text-sm text-muted-foreground">Last command: {{ last() }}</p>
  `,
})
export default class CommandExample {
  readonly last = signal("nothing yet")
}
