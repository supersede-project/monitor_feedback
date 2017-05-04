import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class ImageReward extends BaseReward {

    imageUrl: string;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowConfig: any) {
        super(gamifiedFeedback, id, flowConfig);
        this.configureReward();
        this.addFeedbackFormListener()
    }

    configureReward() {
    }

    addFeedbackFormListener() {
        document.body.addEventListener(this.getEventListenerId(), this.executeReward, false);
    }

    executeReward() {
        $('.gamified-image-reward').append("<img src=" + this.getFlowConfig().imageUrl + " />");
    }

    // TODO ersetzen mit event kanone
    onSubmitcomplete() {
        this.executeReward();
    }
}
