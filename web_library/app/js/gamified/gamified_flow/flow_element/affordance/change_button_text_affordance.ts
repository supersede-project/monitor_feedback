/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class ChangeButtonTextAffordance extends BaseAffordance {

    private triggered: boolean = false;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
        this.addTriggerListener();
    }

    addTriggerListener() {
        document.body.addEventListener("affordance_" + this.getFlowId(), this.executeAffordance, false);
    }

    executeAffordance() {
        console.log("getriggert ey");
        console.info(this.getGamifiedFeedback());
        let app = this.getGamifiedFeedback().getFeedbackApp();

        if (this.triggered) {
            app.setFeedbackButtonText("cheekyButton.mouseOver");
        } else {
            app.setFeedbackButtonText("feedbackButton.text")
        }
    }
}