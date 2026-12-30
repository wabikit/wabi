// Import and register all your controllers from the importmap via controllers/**/*_controller
import { application } from "controllers/application"
import { lazyLoadControllersFrom } from "@hotwired/stimulus-loading"
// Loads a controller, and the Zag.js machine it needs, when a page uses it.
lazyLoadControllersFrom("controllers", application)
