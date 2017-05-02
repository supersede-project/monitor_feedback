import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

export abstract class BaseReward extends BaseFlowElement {

    gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback, propertyKey) {
        super(gamifiedFeedback, propertyKey);
        this.gamifiedFeedback.feedbackApp.dialogView.addSubmitCallback(this);
    }

    abstract onSubmitcomplete();

    private setFeedbackFormListener(id: number) {
        let affordance = $("#reward" + id).on("reward" + id, function (event) {
            // make something
        })
    }
}
