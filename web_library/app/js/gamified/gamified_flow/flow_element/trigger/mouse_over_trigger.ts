import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class MouseOverTrigger extends BaseTrigger {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowConfig: any) {
        super(gamifiedFeedback, id, flowConfig);
        this.configureTrigger();
    }

    configureTrigger() {
        let myClass = this;
        this.getGamifiedFeedback().getFeedbackApp().feedbackButton.on('mouseover', function (event) {
            myClass.triggerAffordance(event);
        });
        this.getGamifiedFeedback().getFeedbackApp().feedbackButton.on('mouseout', function (event) {
            myClass.triggerAffordance(event);
        });
    }
}