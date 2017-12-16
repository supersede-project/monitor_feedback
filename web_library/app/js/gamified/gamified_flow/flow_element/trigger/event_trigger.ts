import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class EventTrigger extends BaseTrigger {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureTrigger();
    }

    configureTrigger() {
        if (this.getFlowElementConfig().event == undefined) {

            console.error("gamified-flow event trigger event not defined.");
        }

        if (this.getFlowElementConfig().elementId == undefined) {

            console.error("gamified-flow event trigger element Id not defined.");
        }

        let element = $('#' + this.getFlowElementConfig().elementId);

        let eventHandler = element.attr(this.getFlowElementConfig().event);
        let event = $('#' + this.getFlowElementConfig().event);
        if (eventHandler != undefined || eventHandler == null) {

            console.error("gamified-flow event trigger spcecified event does not exist on this element.");
        }

        let myClass = this;
        element.on(event, function (event) {
            myClass.triggerAffordance(event);
        });
    }
}