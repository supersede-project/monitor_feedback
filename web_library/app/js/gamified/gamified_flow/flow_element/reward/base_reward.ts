import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

export abstract class BaseReward extends BaseFlowElement {

    constructor(gamifiedFeedback: GamifiedFeedback, propertyKey) {
        super(gamifiedFeedback, propertyKey);
        gamifiedFeedback.getFeedbackApp().dialogView.addSubmitCallback(this);
    }

    abstract onSubmitcomplete();

    abstract addFeedbackFormListener();

    abstract executeReward();
}
