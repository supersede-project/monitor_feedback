///<reference path="../../base_flow_element.ts"/>
import {Trigger} from "./base_trigger";
/**
 * Created by rb25 on 04.04.2017.
 */
export class PageVisitTrigger extends Trigger {


    // properties are: number of page visits and action to trigger

    configurePageVisits() {
        let expectedPageVisits = this.gamifiedFeedback.getPropertyParameterValue(super.getPropertyKey());
        let actualPageVisits = parseInt(localStorage.getItem(super.getPropertyKey()));
        this.executeActionByVisitNumbers(actualPageVisits, expectedPageVisits, super.getPropertyKey());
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
