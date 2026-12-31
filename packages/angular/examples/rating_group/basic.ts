import { Component, signal } from "@angular/core"
import { WabiRatingGroup, WabiRatingGroupControl, WabiRatingGroupLabel } from "@wabikit/angular"

@Component({
  selector: "rating-group-example",
  imports: [WabiRatingGroup, WabiRatingGroupControl, WabiRatingGroupLabel],
  template: `
    <div wabiRatingGroup [(value)]="stars" name="stars" allowHalf>
      <label wabiRatingGroupLabel>Your rating: {{ stars() }}</label>
      <div wabiRatingGroupControl></div>
    </div>
  `,
})
export default class RatingGroupExample {
  readonly stars = signal(3.5)
}
