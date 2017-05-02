import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class PageVisitTrigger extends BaseTrigger {

    private numberOfPageVisits: number;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, numberOfPageVisits: number) {
        super(gamifiedFeedback, id);
        this.numberOfPageVisits = numberOfPageVisits;
        this.configureTrigger();
    }

    configureTrigger() {
        let pageVisitsKey = "trigger-page-visits";
        let expectedPageVisits = this.numberOfPageVisits;
        let actualPageVisits = parseInt(localStorage.getItem(pageVisitsKey));
        this.checkVisitedNumbersOfPage(actualPageVisits, expectedPageVisits, pageVisitsKey);
    }

    /*    configureTriggerOnElement() {
     $("#elementId").on("click", function () {
     // trigger
     });
     } */

    // TODO REFACTOR CODE
    private checkVisitedNumbersOfPage(actualVisits, expectedVisits, propertyKey) {
        if (!isNaN(actualVisits)) {
            if (expectedVisits <= actualVisits) {
                this.storeValueIntoLocalStorage(0, propertyKey);
                this.triggerAffordance();
            } else {
                this.storeValueIntoLocalStorage(actualVisits + 1, propertyKey);
            }
        } else {
            this.storeValueIntoLocalStorage(1, propertyKey);
        }
    }

    private storeValueIntoLocalStorage(value, propertyKey) {
        localStorage.setItem(propertyKey, (value).toString());
    }
}
