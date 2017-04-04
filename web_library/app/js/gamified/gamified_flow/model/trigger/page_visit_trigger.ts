import {Trigger} from "./trigger_base";
/**
 * Created by rb25 on 04.04.2017.
 */
export class PageVisitTrigger extends Trigger {

    configurePageVisits() {
        let propertyKey = 'numberOfPageVisits';
        if (this.gamifiedFeedback.isPropertyActive(propertyKey)) {
            let expectedPageVisits = this.gamifiedFeedback.getPropertyParameterValue(propertyKey);
            let actualPageVisits = parseInt(localStorage.getItem(propertyKey));
            this.gamifiedFeedback.executeActionByVisitNumbers(actualPageVisits, expectedPageVisits, propertyKey);
        }
    }
}
