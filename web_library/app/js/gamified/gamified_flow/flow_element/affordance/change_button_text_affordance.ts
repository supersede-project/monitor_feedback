/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class ChangeButtonTextAffordance extends BaseAffordance {

    constructor(gamifiedFeedback: GamifiedFeedback, propertyKey) {
        super(gamifiedFeedback, propertyKey);
    }

    changeButtonText() {
        let app = this.gamifiedFeedback.feedbackApp;
        app.setFeedbackButtonText("cheekyButton.mouseOver");
    }
}