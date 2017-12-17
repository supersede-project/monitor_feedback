/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class ChangeButtonTextAffordance extends BaseAffordance {

    private button;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        gamifiedFeedback.getFeedbackApp().configureFeedbackButton();
        this.getFlowElementConfig().buttonId = gamifiedFeedback.getFeedbackApp().feedbackButton.attr('id');
        this.configureAffordance();
        this.addTriggerListener();
    }

    configureAffordance() {
        this.button = $('#' + this.getFlowElementConfig().buttonId);
        this.button.text(this.getFlowElementConfig().initButtonText);

        if (this.getFlowElementConfig().initButtonText == undefined) {
            console.error("gamified-flow change button text affordance init button text not defined.")

        }

        if (this.getFlowElementConfig().triggeredText == undefined) {
            console.error("gamified-flow change button text affordance triggered text not defined.")
        } else {
            let _that = this;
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
        }

    }

    addTriggerListener() {
    }

    executeAffordance(event: CustomEvent) {
    }
}