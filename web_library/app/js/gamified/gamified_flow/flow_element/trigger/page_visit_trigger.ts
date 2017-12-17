import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class PageVisitTrigger extends BaseTrigger {

    private pageVisitsKey = "trigger-page-visits";

    private actualPageVisits;
    private numberOfPageVisits;


    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
    }

    configureTrigger() {
        this.actualPageVisits = parseInt(localStorage.getItem(this.pageVisitsKey)) || 0;
        this.actualPageVisits+=1;

        this.numberOfPageVisits = this.getFlowElementConfig().numberOfPageVisits

        if (this.numberOfPageVisits == undefined || isNaN(this.numberOfPageVisits)) {
            console.error("gamified-flow page visit trigger number of page visits not defined.")
        }
    }

    init():void {
        this.checkVisitedNumbersOfPage(this.actualPageVisits, this.numberOfPageVisits, this.pageVisitsKey);
    }

    private checkVisitedNumbersOfPage(actualVisits, expectedVisits, propertyKey) {
        if (!isNaN(actualVisits)) {
            if (expectedVisits === actualVisits) {
                this.storeValueIntoLocalStorage(0, propertyKey);
                this.triggerFlow();
            } else {
                this.storeValueIntoLocalStorage(actualVisits, propertyKey);
            }
        } else {
            this.storeValueIntoLocalStorage(1, propertyKey);
        }
    }

    private storeValueIntoLocalStorage(value, propertyKey) {
        localStorage.setItem(propertyKey, (value).toString());
    }
}
