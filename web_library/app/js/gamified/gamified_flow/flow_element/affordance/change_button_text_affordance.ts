/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class ChangeButtonTextAffordance extends BaseAffordance {

    private button;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureAffordance();
        this.addTriggerListener();
    }

    configureAffordance() {
        this.button = $('#' + this.getFlowElementConfig().buttonId);
        this.button[0].text = this.getFlowElementConfig().initButtonText;

        if (this.getFlowElementConfig().initButtonText == undefined) {
            console.error("gamified-flow change button text affordance init button text not defined.")

        }

        if (this.getFlowElementConfig().triggeredText == undefined) {
            console.error("gamified-flow change button text affordance triggered text not defined.")

        }

        if (this.getFlowElementConfig().buttonId == undefined) {
            console.error("gamified-flow change button text affordance button id not defined.")

        }

        if (this.button == undefined) {
            console.error("gamified-flow change button text affordance button not found.")
        }

    }

    addTriggerListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeAffordance(event)
        }, false);
    }

    executeAffordance(event: CustomEvent) {
        if (event.detail.type == 'mouseover') {
            this.button[0].text = this.getFlowElementConfig().triggeredText;
        } else if (event.detail.type == 'mouseout') {
            this.button[0].text = this.getFlowElementConfig().initButtonText;
        }
    }
}