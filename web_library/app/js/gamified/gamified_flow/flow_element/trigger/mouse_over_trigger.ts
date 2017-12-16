import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class MouseOverTrigger extends BaseTrigger {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureTrigger();
    }

    configureTrigger() {
        let myClass = this;
        let element = $('#' + this.getFlowElementConfig().elementId);

        if (this.getFlowElementConfig().elementId == undefined) {
            console.error("gamified-flow mouse over trigger element Id not defined.")
        }
        if (element == undefined) {
            console.error("gamified-flow mouse over trigger element to trigger not found.")
        }

        element.on('mouseover', function (event) {
            myClass.triggerAffordance(event);
        });

        element.on('mouseout', function (event) {
            myClass.triggerAffordance(event);
        });
    }
}