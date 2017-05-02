import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class MouseOverTrigger extends BaseTrigger {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
        this.configureTrigger();
    }

    configureTrigger() {
        let app = this;
        this.gamifiedFeedback.feedbackApp.feedbackButton.on('mouseover', function () {
            app.triggerAffordance();
        });
        this.gamifiedFeedback.feedbackApp.feedbackButton.on('mouseout', function () {
            app.triggerAffordance();
        });
    }

    configureCheekyButton() {
        let apps = this.gamifiedFeedback.feedbackApp;
        let app = this;
        let propertyKey = 'cheekyButton';
        if (this.gamifiedFeedback.isPropertyActive(propertyKey)) {
            this.gamifiedFeedback.feedbackApp.feedbackButton.on('mouseover', function () {
                //           app.actionOnTrigger;
                //app.setFeedbackButtonText("cheekyButton.mouseOver");
            });
            this.gamifiedFeedback.feedbackApp.feedbackButton.on('mouseout', function () {
                //app.setFeedbackButtonText("feedbackButton.text");
            });
        }
    }
}