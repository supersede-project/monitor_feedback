/**
 * Created by rb25 on 04.05.2017.
 */
import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class ChangeButtonTextReward extends BaseReward {

    private button;

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
    }

    configureReward() {
        this.button = this.getGamifiedFeedback().getFeedbackApp().feedbackButton;
        if (this.getFlowElementConfig().buttonId == undefined) {
            console.error("gamified-flow change button text reward button id not defined.")
        }
        if (this.button == undefined) {
            console.error("gamified-flow change button text reward button with specified Id not found.")
        }
        if (this.getFlowElementConfig().text == undefined) {
            console.error("gamified-flow change button text reward text not defined.")
        }
    }

    show() {
        this.button = this.getGamifiedFeedback().getFeedbackApp().feedbackButton;
        this.button.text(this.getFlowElementConfig().text);
        this.button.unbind('mouseenter mouseleave');
    }

}
