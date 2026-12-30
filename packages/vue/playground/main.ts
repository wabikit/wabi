import { createApp } from "vue"
import App from "./App.vue"
import { pageFrom } from "./pages"
import "./style.css"

createApp(App, { page: pageFrom(location.search) }).mount("#app")
