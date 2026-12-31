import { AngularNodeAppEngine, createNodeRequestHandler, writeResponseToNodeResponse } from "@angular/ssr/node"

const engine = new AngularNodeAppEngine()

/** Used by `ng serve`, which serves the assets itself. */
export const reqHandler = createNodeRequestHandler(async (request, response, next) => {
  const rendered = await engine.handle(request)
  if (rendered) await writeResponseToNodeResponse(rendered, response)
  else next()
})
