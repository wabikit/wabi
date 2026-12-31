import { bootstrapApplication, provideClientHydration } from "@angular/platform-browser"
import { Playground } from "./app"

bootstrapApplication(Playground, { providers: [provideClientHydration()] }).catch(console.error)
