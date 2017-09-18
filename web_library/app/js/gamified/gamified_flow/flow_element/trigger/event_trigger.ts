import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class EventTrigger extends BaseTrigger {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureTrigger();
    }

    configureTrigger() {
        let myClass = this;
        let element = $('#' + this.getFlowElementConfig().elementId);
        let event = $('#' + this.getFlowElementConfig().event);

        element.on(event, function (event) {
            myClass.triggerAffordance(event);
        });
    }
}