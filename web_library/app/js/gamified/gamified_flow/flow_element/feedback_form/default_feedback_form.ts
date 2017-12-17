import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFeedbackForm} from "./base_feedback_form";

export class DefaultFeedbackForm extends BaseFeedbackForm {


    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
    }

    configureFeedbackForm(){};

    show(): void {
        this.getGamifiedFeedback().getFeedbackApp().dialogView.addSubmitCallback(this.getFlow().reward);
        this.getGamifiedFeedback().getFeedbackApp().dialogView.toggleDialog();
    }

    triggerReward(): void {
        this.getFlow().reward.show();
    }
}




