import { createPage } from "./hydration-page"
import "./style.css"

createPage(location.search).mount("#app")
document.body.dataset.hydrated = "true"
