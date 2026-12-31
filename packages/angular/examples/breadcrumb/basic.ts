import { Component } from "@angular/core"
import {
  WabiBreadcrumb, WabiBreadcrumbItem, WabiBreadcrumbLink, WabiBreadcrumbList,
  WabiBreadcrumbPage, WabiBreadcrumbSeparator,
} from "@wabikit/angular"

@Component({
  selector: "breadcrumb-example",
  imports: [
    WabiBreadcrumb, WabiBreadcrumbItem, WabiBreadcrumbLink, WabiBreadcrumbList,
    WabiBreadcrumbPage, WabiBreadcrumbSeparator,
  ],
  template: `
    <nav wabiBreadcrumb>
      <ol wabiBreadcrumbList>
        <li wabiBreadcrumbItem><a wabiBreadcrumbLink href="#">Home</a></li>
        <li wabiBreadcrumbSeparator></li>
        <li wabiBreadcrumbItem><a wabiBreadcrumbLink href="#">Projects</a></li>
        <li wabiBreadcrumbSeparator></li>
        <li wabiBreadcrumbItem><span wabiBreadcrumbPage>Website</span></li>
      </ol>
    </nav>
  `,
})
export default class BreadcrumbExample {}
