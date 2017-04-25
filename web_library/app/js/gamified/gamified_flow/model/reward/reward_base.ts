/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {apiEndpointRepository} from "../../../../config";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class Reward {

    gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback) {
        this.gamifiedFeedback = gamifiedFeedback;
        this.gamifiedFeedback.feedbackApp.dialogView.addSubmitCallback(this);

    }

    abstract onSubmitcomplete();
}
