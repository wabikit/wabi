import { bootstrapApplication, provideClientHydration, type BootstrapContext } from "@angular/platform-browser"
import { provideServerRendering, RenderMode, withRoutes } from "@angular/ssr"
import { Playground } from "./app"

export default (context: BootstrapContext) =>
  bootstrapApplication(Playground, {
    providers: [provideClientHydration(), provideServerRendering(withRoutes([{ path: "**", renderMode: RenderMode.Server }]))],
  }, context)
