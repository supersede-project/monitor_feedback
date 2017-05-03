import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class MouseOverTrigger extends BaseTrigger {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
        this.configureTrigger();
    }

    configureTrigger() {
        let app = this;
        this.getGamifiedFeedback().getFeedbackApp().feedbackButton.on('mouseover', function (event) {
            app.triggerAffordance(event);
        });
        this.getGamifiedFeedback().getFeedbackApp().feedbackButton.on('mouseout', function (event) {
            app.triggerAffordance(event);
        });
    }
}