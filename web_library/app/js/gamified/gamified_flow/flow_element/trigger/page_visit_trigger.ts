import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class PageVisitTrigger extends BaseTrigger {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
    }

    configurePageVisits(expectedVisits) {
        let pageVisitsKey = "page-visits";
        let expectedPageVisits = 5; //expectedVisits
        let actualPageVisits = parseInt(localStorage.getItem(pageVisitsKey));
        this.executeActionByVisitNumbers(actualPageVisits, expectedPageVisits, pageVisitsKey);
    }

    executeActionByVisitNumbers(actualVisits, expectedVisits, propertyKey) {
        if (!isNaN(actualVisits)) {
            if (expectedVisits <= actualVisits) {
                this.storeValueIntoLocalStorage(0, propertyKey);
                // TODO this is a showcase for the assesment and will be changed after the presentation.
                // trigger certain action
                alert("trigger page visits");
                //this.configurePaperplaneFeedy(this);
            } else {
                this.storeValueIntoLocalStorage(actualVisits + 1, propertyKey);
            }
        } else {
            this.storeValueIntoLocalStorage(1, propertyKey);
        }
    }

    storeValueIntoLocalStorage(value, propertyKey) {
        localStorage.setItem(propertyKey, (value).toString());
    }
}
