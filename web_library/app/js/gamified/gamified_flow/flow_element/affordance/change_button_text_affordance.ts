/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class ChangeButtonTextAffordance extends BaseAffordance {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
        this.addTriggerListener();
    }

    addTriggerListener() {
        let myClass = this;
        document.body.addEventListener("affordance_" + this.getFlowId(), function (event: CustomEvent) {
            myClass.executeAffordance(event)
        }, false);
    }

    executeAffordance(event: CustomEvent) {
        let app = this.getGamifiedFeedback().getFeedbackApp();
        if (event.detail.type == 'mouseover') {
            app.setFeedbackButtonText("cheekyButton.mouseOver");
        } else if (event.detail.type == 'mouseout') {
            app.setFeedbackButtonText("feedbackButton.text")
        }
    }
}