import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class PageVisitTrigger extends BaseTrigger {

    private pageVisitsKey = "trigger-page-visits";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureTrigger();
    }

    configureTrigger() {
        let actualPageVisits = parseInt(localStorage.getItem(this.pageVisitsKey)) + 1;

        let numberOfPageVistis = this.getFlowElementConfig().numberOfPageVisits

        if (numberOfPageVistis == undefined || isNaN(numberOfPageVistis)) {
            console.error("gamified-flow page visit trigger number of page visits not defined.")
        }

        this.checkVisitedNumbersOfPage(actualPageVisits, numberOfPageVistis, this.pageVisitsKey);
    }

    private checkVisitedNumbersOfPage(actualVisits, expectedVisits, propertyKey) {
        if (!isNaN(actualVisits)) {
            if (expectedVisits === actualVisits) {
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
