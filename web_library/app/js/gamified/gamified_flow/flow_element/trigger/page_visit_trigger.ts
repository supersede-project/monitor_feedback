import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class PageVisitTrigger extends BaseTrigger {

    private numberOfPageVisits: number;
    private pageVisitsKey = "trigger-page-visits";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureTrigger();
    }

    configureTrigger() {
        let actualPageVisits = parseInt(localStorage.getItem(this.pageVisitsKey));
        this.checkVisitedNumbersOfPage(actualPageVisits, this.getFlowElementConfig().numberOfPageVisits, this.pageVisitsKey);
    }

    // TODO REFACTOR CODE
    private checkVisitedNumbersOfPage(actualVisits, expectedVisits, propertyKey) {
        if (!isNaN(actualVisits)) {
            console.log('actual visits: ' + actualVisits);
            console.log('expected visits: ' + expectedVisits);
            if (expectedVisits <= actualVisits) {
                console.log('page visit triggered affordance');
                this.storeValueIntoLocalStorage(0, propertyKey);
                this.triggerAffordance(new Event(propertyKey));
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
