/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordance";

export class ChangeButtonTextAffordance extends BaseAffordance {

    private button;

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
        gamifiedFeedback.getFeedbackApp().configureFeedbackButton();
    }

    configureAffordance() {
        let _that = this;
        this.button = this.getGamifiedFeedback().getFeedbackApp().feedbackButton;

        if (this.getFlowElementConfig().initButtonText == undefined) {
            console.error("gamified-flow change button text affordance init button text not defined.")
        }

        if (this.getFlowElementConfig().triggeredText == undefined) {
            console.error("gamified-flow change button text affordance triggered text not defined.")
        } else {
            this.button.hover(function(){
                    _that.button.text(_that.getFlowElementConfig().triggeredText);
                }, function(){
                    _that.button.text(_that.getFlowElementConfig().initButtonText);
            });
        }

        if (this.getFlowElementConfig().buttonId == undefined) {
            console.error("gamified-flow change button text affordance button id not defined.")
        }

        if (this.button == undefined) {
            console.error("gamified-flow change button text affordance button not found.")
        } else {
            this.button.click(ev => {
                event.preventDefault();
                event.stopPropagation();
                _that.getFlow().feedbackForm.show();
            });

        }
        this.button.hide();
    }

    show(){
        this.button.text(this.getFlowElementConfig().initButtonText);
        this.button.show();
    }
}